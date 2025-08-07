<template>
  <div class="login-box">
    <div class="login-logo">
      <!-- <svg-icon name="logo" :size="45" /> -->
      <img src="~@/assets/images/logo.png" width="45" />
      <h1 class="mb-0 ml-2 text-3xl font-bold">Element Admin</h1>
    </div>
    <el-form layout="horizontal" :model="state.formInline">
      <el-form-item>
        <el-input v-model:value="state.formInline.username" size="large" placeholder="rootadmin">
          <template #prefix>
            <el-icon :size="size" :color="color">
              <User />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model:value="state.formInline.password" size="large" type="password"
          placeholder="123456" autocomplete="new-password">
          <template #prefix>
            <el-icon :size="size" :color="color">
              <Lock />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-input v-model:value="state.formInline.verifyCode" placeholder="验证码" :maxlength="4"
          size="large">
          <template #prefix>
            <el-icon :size="size" :color="color">
              <Cellphone />
            </el-icon>
          </template>
          <template #suffix>
            <img :src="state.captcha" class="absolute right-0 h-full cursor-pointer"
              @click="setCaptcha" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSubmit" size="large" :loading="state.loading" block>
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessageBox, ElMessage } from 'element-plus';
// import { useUserStore } from '@/store/modules/user';
// import { getImageCaptcha } from '@/api/login';
// import { to } from '@/utils/awaitTo';

const state = reactive({
  loading: false,
  captcha: '',
  formInline: {
    username: 'rootadmin',
    password: '123456',
    verifyCode: '00000',
    captchaId: '',
  },
});

const route = useRoute();
const router = useRouter();

// const userStore = useUserStore();

const setCaptcha = async () => {
  // const { id, img } = await getImageCaptcha({ width: 100, height: 50 });
  // state.captcha = img;
  // state.formInline.captchaId = id;
};
setCaptcha();

const handleSubmit = async () => {
  localStorage.setItem("username","rootadmin")
  router.replace((route.query.redirect as string) ?? '/')
  return
  const { username, password, verifyCode } = state.formInline;
  if (username.trim() == '' || password.trim() == '') {
    return ElMessage({
      message: '用户名或密码不能为空！',
      type: 'warning',
    })
  }
  if (!verifyCode) {
    return ElMessage({
      message: '请输入验证码！',
      type: 'warning',
    })
  }
  // message.loading('登录中...', 0);
  state.loading = true;
  console.log(state.formInline);
  // params.password = md5(password)

  const [err] = await to(userStore.login(state.formInline));
  if (err) {
    ElMessageBox.alert(err.message, '提示', {
      // if you want to disable its autofocus
      // autofocus: false,
      confirmButtonText: 'OK',
      callback: (action: Action) => {
        ElMessage({
          type: 'info',
          message: `action: ${action}`,
        })
      },
    })
    setCaptcha();
  } else {
    ElMessage({
      message: '',
      type: 'success',
    })
    setTimeout(() => router.replace((route.query.redirect as string) ?? '/'));
  }
  state.loading = false;
};
</script>

<style lang="less" scoped>
.login-box {
  display: flex;
  width: 100vw;
  height: 100vh;
  padding-top: 240px;
  background: url("~@/assets/login.svg");
  background-size: 100%;
  flex-direction: column;
  align-items: center;

  .login-logo {
    display: flex;
    margin-bottom: 30px;
    align-items: center;

    .svg-icon {
      font-size: 48px;
    }
  }

  :deep(.ant-form) {
    width: 400px;

    .ant-col {
      width: 100%;
    }

    .ant-form-item-label {
      padding-right: 6px;
    }
  }
}
</style>
