import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '@/layout/defaultLayout.vue'
import PageHome from '@/pages/pageHome.vue'
import PageWatch from '@/pages/pageWatch.vue'
import PageSearch from '@/pages/pageSearch.vue'
import PageCategory from '@/pages/pageCategory.vue'
import PageList from '@/pages/pageList.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/phimhay'
    },  
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: 'phimhay',
          component: PageHome,
          name: 'home',
        },
        {
          path: 'xemphim/:slug',
          component: PageWatch,
          name: 'xemphim',
        },
        {
            path: '/danh-sach/:slug',
            name: 'DanhSachPhim',
            component: PageList,
        },
        {
            path: '/the-loai/:slug',
            name: 'TheLoaiPhim',
            component: PageCategory,
        },
        {
          path: '/tim-kiem/:slug',
          name: 'timkiem',
          component: PageSearch,
        },
         { 
          path: '/phim-moi-cap-nhat', 
          name: 'PhimMoi', 
          component: () => import('@/pages/pageNew.vue')
        },
        { 
          path: '/quoc-gia/:slug', 
          name: 'QuocGia', 
          component: PageCategory
        },
      ]
    }
  ],
})

export default router
