<template>
  <div
    class="login-card"
    data-aos="zoom-in"
    data-aos-anchor-placement="top-bottom"
  >
    <div class="login-card-content">
      <h2 class="login-card-title">Login</h2>
      <p class="login-card-text">
        Welcome back! Please log in to access your account.
      </p>
    </div>
    <div class="login-card-form">
      <form
        class="row g-3 needs-validation"
        @submit.prevent="handleSubmit"
        novalidate
      >
        <div class="col-12 p-0">
          <label for="validationCustomUsername" class="form-label">Email</label>
          <div class="input-group has-validation">
            <input
              type="text"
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

        <div class="forget">Forgot Password?</div>

        <div class="form-check">
          <input
            class="form-check-input"
            type="checkbox"
            id="checkChecked"
            v-model="rememberMe"
            checked
          />

          <label class="form-check-label" for="checkChecked">
            Remember me
          </label>
        </div>

        <div class="col-12 p-0">
          <baseButtonVue
            btnText="Login"
            :btnType="'submit'"
            :active="activeBtn === 'login'"
            :btnWidth="'100%'"
            @update:active="activeBtn = 'login'"
          />
        </div>

        <div class="divider">
          <span>OR</span>
        </div>

        <baseButtonVue
          btnText="Login with Google"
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
          <p class="login-card-text text-center text-muted">
            Don't have an account?
            <router-link class="text-primary cursor-pointer" to="/signup"
              >Sign Up</router-link
            >
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
// import { toast } from "vue3-toastify";
import { useRouter } from "vue-router";

const router = useRouter();

import baseButtonVue from "./baseButton.vue";
import googleIcon from "../../assets/img/icons/google-icon.png";

const activeBtn = ref("login");

const email = ref("");
const password = ref("");
const rememberMe = ref(true);
const showPassword = ref(false);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
const isError = ref(false);

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};
const handleSubmit = () => {
  console.log(email.value)
  console.log(password.value)
  console.log(rememberMe.value)
  console.log(showPassword.value)

  if(!emailPattern.test(email.value)){
    alert('Invalid email format')
    isError.value = true;
    return
  }

  if(!passwordPattern.test(password)){
    alert('Invalid Password Format')
    isError.value = true;
    return
  }

   alert("Login successful");
  
  //Reset
  email.value = ""
  password.value = ""
  rememberMe.value = ""
  showPassword.value = ""
}

// const handleSubmit = () => {
//   if (!email.value || !password.value) {
//     toast.error("Email and password are required!");
//     return;
//   }

//   toast.success("Login successful!", {
//     autoClose: 4000,
//   });

//   setTimeout(() => {
//     router.push("/");
//   }, 3000);

//   // Simulate login logic...
//   console.log("Email:", email.value);
//   console.log("Password:", password.value);
//   console.log("Remember Me:", rememberMe.value);

//   // reset
//   email.value = "";
//   password.value = "";
//   rememberMe.value = false;
//  };
</script>

<style lang="scss" scoped>
.login-card .login-card-form .form-control.error-class{
  border: 1px solid red !important;
}
</style>
