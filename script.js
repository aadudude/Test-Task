const COURSES = [
  {
    id: 1,
    title: "The Ultimate Google Ads Training Course",
    category: "Marketing",
    price: 100,
    author: "Jerome Bell",
    image: "./assets/images/course-01.png",
  },
  {
    id: 2,
    title: "Product Management Fundamentals",
    category: "Management",
    price: 480,
    author: "Marvin McKinney",
    image: "./assets/images/course-02.png",
  },
  {
    id: 3,
    title: "HR Management and Analytics",
    category: "HR & Recruiting",
    price: 200,
    author: "Leslie Alexander Li",
    image: "./assets/images/course-03.png",
  },
  {
    id: 4,
    title: "Brand Management & PR Communications",
    category: "Marketing",
    price: 530,
    author: "Kristin Watson",
    image: "./assets/images/course-04.png",
  },
  {
    id: 5,
    title: "Graphic Design Basic",
    category: "Design",
    price: 500,
    author: "Guy Hawkins",
    image: "./assets/images/course-05.png",
  },
  {
    id: 6,
    title: "Business Development Management",
    category: "Management",
    price: 400,
    author: "Dianne Russell",
    image: "./assets/images/course-06.png",
  },
  {
    id: 7,
    title: "Highload Software Architecture",
    category: "Development",
    price: 600,
    author: "Brooklyn Simmons",
    image: "./assets/images/course-07.png",
  },
  {
    id: 8,
    title: "Human Resources - Selection and Recruitment",
    category: "HR & Recruiting",
    price: 150,
    author: "Kathryn Murphy",
    image: "./assets/images/course-08.png",
  },
  {
    id: 9,
    title: "User Experience. Human-centered Design",
    category: "Design",
    price: 240,
    author: "Cody Fisher",
    image: "./assets/images/course-09.png",
  },
  {
    id: 10,
    title: "Content Strategy for Social Media Brands",
    category: "Marketing",
    price: 180,
    author: "Savannah Nguyen",
    image: "./assets/images/course-01.png",
  },
  {
    id: 11,
    title: "Email Funnels and Retention Systems",
    category: "Marketing",
    price: 220,
    author: "Devon Lane",
    image: "./assets/images/course-04.png",
  },
  {
    id: 12,
    title: "Strategic Leadership for Product Teams",
    category: "Management",
    price: 510,
    author: "Albert Flores",
    image: "./assets/images/course-06.png",
  },
  {
    id: 13,
    title: "IT Hiring Playbook for Growing Teams",
    category: "HR & Recruiting",
    price: 260,
    author: "Jenny Wilson",
    image: "./assets/images/course-03.png",
  },
  {
    id: 14,
    title: "HR Metrics and Workforce Planning",
    category: "HR & Recruiting",
    price: 310,
    author: "Annette Black",
    image: "./assets/images/course-08.png",
  },
  {
    id: 15,
    title: "Recruiter Communication Essentials",
    category: "HR & Recruiting",
    price: 170,
    author: "Wade Warren",
    image: "./assets/images/course-03.png",
  },
  {
    id: 16,
    title: "Frontend Performance Optimization",
    category: "Development",
    price: 350,
    author: "Jacob Jones",
    image: "./assets/images/course-07.png",
  },
  {
    id: 17,
    title: "Backend Scalability in Distributed Systems",
    category: "Development",
    price: 620,
    author: "Ralph Edwards",
    image: "./assets/images/course-02.png",
  },
];

const CATEGORY_COLORS = {
  Marketing: "success",
  Management: "info",
  "HR & Recruiting": "warning",
  Design: "accent",
  Development: "violet",
};

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_COUNT = 3;

const state = {
  activeCategory: "All",
  searchQuery: "",
  visibleCount: INITIAL_VISIBLE_COUNT,
};

const elements = {
  tabs: document.querySelector("#category-tabs"),
  search: document.querySelector("#course-search"),
  grid: document.querySelector("#courses-grid"),
  loadMore: document.querySelector("#load-more"),
  emptyState: document.querySelector("#empty-state"),
};

const CATEGORY_ORDER = ["All", "Marketing", "Management", "HR & Recruiting", "Design", "Development"];

function buildCategories(searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchableCourses = COURSES.filter((course) => {
    return normalizedQuery.length === 0 || course.title.toLowerCase().includes(normalizedQuery);
  });

  const counts = searchableCourses.reduce(
    (accumulator, course) => {
      accumulator[course.category] = (accumulator[course.category] || 0) + 1;
      return accumulator;
    },
    { All: searchableCourses.length }
  );

  return CATEGORY_ORDER.map((categoryName) => ({
    name: categoryName,
    count: counts[categoryName] || 0,
  }));
}

function filterCourses() {
  return COURSES.filter((course) => {
    const matchesCategory =
      state.activeCategory === "All" || course.category === state.activeCategory;
    const normalizedQuery = state.searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery.length === 0 || course.title.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });
}

function renderTabs() {
  const categories = buildCategories(state.searchQuery);

  elements.tabs.innerHTML = categories
    .map((category) => {
      const isActive = category.name === state.activeCategory;

      return `
        <button
          class="courses__tab tab-number${isActive ? " tab-number--active" : ""}"
          type="button"
          role="tab"
          aria-selected="${isActive}"
          aria-disabled="${category.count === 0}"
          data-category="${category.name}"
        >
          <span class="tab-number__label">${category.name}</span>
          <span class="tab-number__count">${category.count}</span>
        </button>
      `;
    })
    .join("");
}

function renderCourses() {
  const filteredCourses = filterCourses();
  const visibleCourses = filteredCourses.slice(0, state.visibleCount);

  elements.grid.innerHTML = visibleCourses
    .map((course) => {
      const colorModifier = CATEGORY_COLORS[course.category] || "success";

      return `
        <li class="courses__item course-card" data-category="${course.category}">
          <article class="course-card__inner">
            <img class="course-card__image" src="${course.image}" alt="${course.title}" loading="lazy" />
            <div class="course-card__content">
              <span class="course-card__badge course-card__badge--${colorModifier}">${course.category}</span>
              <h2 class="course-card__title">${course.title}</h2>
              <p class="course-card__meta">
                <span class="course-card__price">$${course.price}</span>
                <span class="course-card__divider" aria-hidden="true"></span>
                <span class="course-card__author">by ${course.author}</span>
              </p>
            </div>
          </article>
        </li>
      `;
    })
    .join("");

  const hasResults = filteredCourses.length > 0;
  const canLoadMore = filteredCourses.length > visibleCourses.length;

  elements.emptyState.hidden = hasResults;
  elements.loadMore.hidden = !hasResults || !canLoadMore;
}

function updateView() {
  renderTabs();
  renderCourses();
}

elements.tabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-category]");

  if (!tab) {
    return;
  }

  state.activeCategory = tab.dataset.category;
  state.visibleCount = INITIAL_VISIBLE_COUNT;
  updateView();
});

elements.search.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  state.visibleCount = INITIAL_VISIBLE_COUNT;
  renderCourses();
});

elements.loadMore.addEventListener("click", () => {
  state.visibleCount += LOAD_MORE_COUNT;
  renderCourses();
});

updateView();
