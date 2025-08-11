<template>
  <section class="courses-section">
    <div class="row justify-content-center g-4">
      <div class="col-12">
        <div class="card h-100 bg-transparent border-0">
          <SectionContent
            title="Courses"
            description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
            routerlink="courses"
          />
        </div>
      </div>
      <div class="col-12">
        <div class="card h-100 bg-transparent border-0">
          <div class="row row-cols-1 row-cols-md-3 g-4">
            <div
              class="col-12 col-md-6 col-lg-4"
              v-for="course in courses"
              :key="course.id"
            >
              <CoursesCardVue
                :image="course.image"
                :duration="course.duration"
                :level="course.level"
                :instructor="course.instructor"
                :title="course.title"
                :description="course.description"
                :link="course.link"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionContent from "../common-folder/SectionContent.vue";
import CoursesCardVue from "../common-folder/CoursesCard.vue";

const courses = [
  {
    id: 1,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-1.jpg",
    duration: "4 Weeks",
    level: "Beginner",
    instructor: "John Smith",
    title: "Web Design Fundamentals",
    description:
      "Learn the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.",
    link: "#",
  },
  {
    id: 2,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-2.jpg",
    duration: "6 Weeks",
    level: "Intermediate",
    instructor: "Emily Johnson",
    title: "UI/UX Design",
    description:
      "Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques.",
    link: "#",
  },
  {
    id: 3,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-3.jpg",
    duration: "8 Weeks",
    level: "Intermediate",
    instructor: "David Brown",
    title: "Mobile App Development",
    description:
      "Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin.",
    link: "#",
  },
  {
    id: 4,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-4.jpg",
    duration: "10 Weeks",
    level: "Beginner",
    instructor: "Sarah Thompson",
    title: "Graphic Design for Beginners",
    description:
      "Discover the fundamentals of graphic design, including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media.",
    link: "#",
  },
  {
    id: 5,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-5.jpg",
    duration: "10 Weeks",
    level: "Intermediate",
    instructor: "Michael Adams",
    title: "Front-End Web Development",
    description:
      "Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites.",
    link: "#",
  },
  {
    id: 6,
    image: "https://teeboicode.github.io/TeeAcademia/img/side-view-6.jpg",
    duration: "6 Weeks",
    level: "Advance",
    instructor: "Jennifer Wilson",
    title: "Advanced JavaScript",
    description:
      "Take your JavaScript skills to the next level. Explore advanced concepts like closures, prototypes, asynchronous programming, and ES6 features. Build complex applications with confidence.",
    link: "#",
  },
];
</script>

<style lang="scss" scoped></style>
