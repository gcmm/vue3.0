import { defineStore } from 'pinia'


// 第一个参数是应用程序中 store 的唯一 id
export const useUsersStore = defineStore('users', {
  // 其它配置项
  state() {
      return {
        name:"GCM",
        age:"27",
        sex:"男",
        navTheme:"light",
        layout: 'sidemenu' || 'topmenu'
      }
  },
  getters: {
    getAddAge: (state) => {
      return state.age + 100;
    },
    getNameAndAge(): string {
      return this.name + this.getAddAge; // 调用其它getter
    },
    getAddAgePar: (state) => {
      return (num: string) => state.age + num;
    },
  },
  actions: {
    saveName(name: string) {
      this.name = name;
    },
  },
})
