<template>
  <section class="benefits-section">
    <div class="row justify-content-center g-4">
      <div class="col-12">
        <div class="card h-100 bg-transparent border-0">
          <SectionContent
            title="Benefits"
            description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
            routerlink="benefits"
          />
        </div>
      </div>
      <div class="col-12">
        <div class="card h-100 bg-transparent border-0">
          <div class="row g-4 align-items-stretch">
            <div
              class="col-12 col-md-6 col-lg-4"
              v-for="benefit in benefits"
              :key="benefit.id"
            >
              <BenefitsCardVue
                :num="benefit.num"
                :heading="benefit.heading"
                :description="benefit.description"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import BenefitsCardVue from "../common-folder/BenefitsCard.vue";
import SectionContent from "../common-folder/SectionContent.vue";

const benefits = [
  {
    id: 1,
    num: "01",
    heading: "Flexible Learning Schedule",
    description:
      "Fit your coursework around your existing commitments and obligations.",
  },
  {
    id: 2,
    num: "02",
    heading: "Expert Instruction",
    description:
      "Learn from industry experts who have hands-on experience in design and development.",
  },
  {
    id: 3,
    num: "03",
    heading: "Diverse Course Offerings",
    description:
      "Explore a wide range of design and development courses covering various topics.",
  },
  {
    id: 4,
    num: "04",
    heading: "Updated Curriculum",
    description:
      "Access courses with up-to-date content reflecting the latest trends and industry practices.",
  },
  {
    id: 5,
    num: "05",
    heading: "Practical Projects and Assignments",
    description:
      "Develop a portfolio showcasing your skills and abilities to potential employers.",
  },
  {
    id: 6,
    num: "06",
    heading: "Interactive Learning Environment",
    description:
      "Collaborate with fellow learners, exchanging ideas and feedback to enhance your understanding.",
  },
];
</script>

<style lang="scss" scoped></style>
