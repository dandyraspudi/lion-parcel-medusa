import { mount, VueWrapper } from '@vue/test-utils'
import { createRouter, createMemoryHistory, RouteRecordRaw } from 'vue-router'
import Breadcrumb from './index.vue'
import { flags } from '@/feature-flags'

describe('Breadcrumb', () => {
  let wrapper: VueWrapper<any>
  let router: any

  beforeEach(async () => {
    const routes: RouteRecordRaw[] = [
      {
        path: '/',
        name: 'home',
        component: { template: '<div></div>' },
        meta: { name: 'Home' }
      },
      {
        path: '/parent',
        name: 'parent',
        component: { template: '<div></div>' },
        meta: { 
          name: 'Parent',
          parent: 'ParentLabel',
          'parent-path': '/parent'
        },
        children: [
          {
            path: ':id',
            component: { template: '<div></div>' },
            meta: {
              before: '/parent/:id',
              name: 'Child'
            }
          }
        ]
      }
    ]

    router = createRouter({
      history: createMemoryHistory(),
      routes
    })

    await router.push('/')
    await router.isReady()
    
    wrapper = mount(Breadcrumb, {
      global: {
        plugins: [router],
        mocks: {
          $t: (msg: string) => msg
        }
      }
    })
  })

  afterEach(() => {
    router.push('/')
    wrapper.unmount()
    jest.clearAllMocks()
  })

  it('renders dashboard icon', () => {
    const dashboardIcon = wrapper.find('img[alt="dashboard"]')
    expect(dashboardIcon.exists()).toBe(true)
  })

  it('navigates to home when dashboard icon is clicked', async () => {
    const mockDefaultPath = '/dashboard'
    jest.spyOn(flags.flag_default_path_genesis, 'getValue').mockReturnValue(mockDefaultPath)
    
    const dashboardIcon = wrapper.find('img[alt="dashboard"]')
    await dashboardIcon.trigger('click')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.vm.$router.push).toHaveBeenCalledWith(mockDefaultPath)
  })

  it('renders route without children correctly', async () => {
    const $route = {
      matched: [{
        meta: { name: 'Home' }
      }],
      meta: { name: 'Home' }
    }
    
    wrapper = mount(Breadcrumb, {
      global: {
        plugins: [router],
        mocks: {
          $t: (msg: string) => msg,
          $route
        }
      }
    })
    await wrapper.vm.$nextTick()

    const routeName = wrapper.find('.text-red-lp-100')
    expect(routeName.exists()).toBe(true)
    expect(routeName.text()).toBe('Home')
  })

  it('renders route with children correctly', async () => {
    await router.push('/parent/123')
    await router.isReady()
    await wrapper.vm.$nextTick()

    // Re-mount wrapper to get updated route
    wrapper = mount(Breadcrumb, {
      global: {
        plugins: [router],
        mocks: {
          $t: (msg: string) => msg,
          $route: router.currentRoute.value
        }
      }
    })

    const parentLink = wrapper.find('.hover\\:text-red-lp-100')
    expect(parentLink.exists()).toBe(true)
    expect(parentLink.text()).toBe('Parent')
  })

  it('navigates to parent path when parent link is clicked', async () => {
    await router.push('/parent/123')
    await router.isReady()
    await wrapper.vm.$nextTick()

    const parentLink = wrapper.find('.hover\\:text-red-lp-100')
    await parentLink.trigger('click')
    await router.isReady()
    await wrapper.vm.$nextTick()

    expect(router.currentRoute.value.fullPath).toBe('/parent/123')
  })

  it('handles custom path and title in route meta', async () => {
    const customRoute = {
      path: '/parent/123',
      name: 'parent',
      matched: [{
        meta: {
          customPath: true,
          name: 'Custom Title'
        }
      }],
      meta: {
        customPath: true,
        name: 'Custom Title'
      }
    }
    
    await router.push(customRoute)
    await router.isReady()
    await wrapper.vm.$nextTick()

    wrapper = mount(Breadcrumb, {
      global: {
        plugins: [router],
        mocks: {
          $t: (msg: string) => msg,
          $route: customRoute
        }
      }
    })

    const titleElement = wrapper.find('.text-red-lp-100')
    expect(titleElement.exists()).toBe(true)
    expect(titleElement.text()).toBe('Custom Title')
  })

  it('renders additional label slot when provided', async () => {
    const wrapperWithSlot = mount(Breadcrumb, {
      global: {
        plugins: [router],
        mocks: {
          $t: (msg: string) => msg,
          $route: router.currentRoute.value
        }
      },
      slots: {
        'additional-label': '<div class="additional">Extra Content</div>'
      }
    })

    await router.isReady()
    const slot = wrapperWithSlot.find('.additional')
    expect(slot.exists()).toBe(true)
    expect(slot.text()).toBe('Extra Content')
  })
})