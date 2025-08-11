<template>
  <div
    class="signup-card"
    data-aos="zoom-in"
    data-aos-anchor-placement="top-bottom"
  >
    <div class="signup-card-content">
      <h2 class="signup-card-title">Sign Up</h2>
      <p class="signup-card-text">
        Create an account to unlock exclusive features.
      </p>
    </div>
    <div class="signup-card-form">
      <form
        class="row g-3 needs-validation"
        @submit.prevent="handleSubmit"
        novalidate
      >
        <div class="col-12 p-0">
          <label for="validationCustomFullname" class="form-label"
            >Full Name</label
          >
          <div class="input-group has-validation">
            <input
              type="text"
              class="form-control"
              :class="{'error-class': isError}"
              id="validationCustomFullname"
              aria-describedby="inputGroupPrepend"
              placeholder="Enter your full name"
              v-model="fullname"
              required
            />
            <div class="invalid-feedback">Please enter your full name.</div>
          </div>
        </div>

        <div class="col-12 p-0">
          <label for="validationCustomUsername" class="form-label">Email</label>
          <div class="input-group has-validation">
            <input
              type="email"
              class="form-control"
              :class="{'error-class': isError}"
              id="validationCustomUsername"
              aria-describedby="inputGroupPrepend"
              placeholder="Enter your email"
              v-model="email"
              required
            />
            <div class="invalid-feedback">Please choose a username.</div>
          </div>
        </div>

        <div class="col-12 p-0">
          <label for="password" class="form-label">Password</label>
          <div class="position-relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              :class="{'error-class': isError}"
              id="password"
              placeholder="Enter your password"
              required
            />
            <span class="toggle-password" @click="togglePassword">
              <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </span>
          </div>
        </div>

        <div class="form-check">
          <input
            class="form-check-input"
            type="checkbox"
            id="checkChecked"
            v-model="agreeTerms"
            checked
          />

          <label class="form-check-label" for="checkChecked">
            I agree with Terms of Use and Privacy Policy
          </label>
        </div>

        <div class="col-12 p-0">
          <baseButtonVue
            btnText="Sign Up"
            :btnType="'submit'"
            :active="activeBtn === 'signup'"
            :btnWidth="'100%'"
            @update:active="activeBtn = 'signup'"
          />
        </div>

        <div class="divider">
          <span>OR</span>
        </div>

        <baseButtonVue
          btnText="Sign up with Google"
          :bgColor="'btn-elearning-outline'"
          :active="activeBtn === 'contact'"
          :btnWidth="'100%'"
          @update:active="activeBtn = 'contact'"
          style="
            font-size: 14px !important;
            color: #000 !important;
            background: #f1f1f3 !important;
            padding: 10px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          "
        >
          <template #icon>
            <img :src="googleIcon" alt="google-icon" width="24" />
          </template>
        </baseButtonVue>

        <div class="col-12 p-0">
          <p class="signup-card-text text-center text-muted">
            Already have an account?
            <router-link class="text-primary cursor-pointer" to="/login"
              >Login</router-link
            >
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { toast } from "vue3-toastify";
import { useRouter } from "vue-router";

const router = useRouter();

import baseButtonVue from "./baseButton.vue";
import googleIcon from "../../assets/img/icons/google-icon.png";

const activeBtn = ref("signup");

const fullname = ref("");
const email = ref("");
const password = ref("");
const agreeTerms = ref(false);

const showPassword = ref(false);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
const isError = ref(false);

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const handleSubmit = () => {
  // console.log(fullname.value)
  // console.log(email.value)
  // console.log(password.value)
  // console.log(agreeTerms.value)


  if (fullname.value.length<3) {
    isError.value = true;
    alert('Invalid Username');
    return
  }

  if(!emailPattern.test(email.value)){
    alert('Invalid email Format')
    return
  }

  if(!passwordPattern.test(password.value)){
    alert("Invalied Password Pattern")
    return
  }

  alert("Registration successful");

  router.push('/login')

    //Reset
  fullname.value = "";
  email.value = "";
  password.value = "";
  agreeTerms.value = "";
}


// const handleSubmit = () => {
//   if (!email.value || !password.value) {
//     toast.error("Email and password are required!");
//     return;
//   }

//   toast.success("Sign up successful!", {
//     autoClose: 4000,
//   });

//   setTimeout(() => {
//     router.push("/");
//   }, 3000);

//   // Simulate sign up logic...
//   console.log("Full Name:", fullname.value);
//   console.log("Email:", email.value);
//   console.log("Password:", password.value);
//   console.log("Agree Terms:", agreeTerms.value);

//   // reset
//   fullname.value = "";
//   email.value = "";
//   password.value = "";
//   agreeTerms.value = false;
// };

// const handleSubmit = () => {
//   console.log(fullname.value);
//   console.log(email.value); 
// }
</script>

<style lang="scss" scoped>
.signup-card .signup-card-form .form-control.error-class{
  border: 1px solid red !important;
}
</style>
