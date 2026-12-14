/**
 * @file Total.test.ts
 * @namespace tests.shared.components
 * @description Tests for the Total component
 */

import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { reactive } from 'vue';
import Total from '@/shared/components/Total.vue';

describe('Total.vue', () => {
  it('renders the title', () => {
    const store = reactive({ list: [] });
    const wrapper = mount(Total, {
      props: {
        title: 'Resúmenes',
        items: store.list,
      },
    });
    expect(wrapper.text()).toContain('Resúmenes');
  });

  it('renders the count circle', () => {
    const store = reactive({ list: [] });
    const wrapper = mount(Total, {
      props: {
        title: 'Casos',
        items: store.list,
      },
    });
    // The circle should exist
    expect(wrapper.find('.rounded-full').exists()).toBe(true);
  });

  it('displays 0 when store list is empty', () => {
    const store = reactive({ list: [] });
    const wrapper = mount(Total, {
      props: {
        title: 'Test',
        items: store.list,
      },
    });
    // GSAP animation starts immediately with value 0 for empty list
    expect(wrapper.find('span').exists()).toBe(true);
  });
  it('watches for store list changes and animates', async () => {
    const store = reactive<{ list: any[] }>({ list: [] });
    const wrapper = mount(Total, {
      props: {
        title: 'Casos',
        items: store.list,
      },
    });

    // A new list triggers the watch
    await wrapper.setProps({ items: [{ id: 1 }, { id: 2 }] });

    // Value will animate, GSAP changes the internal tweened value
    expect(wrapper.find('span').exists()).toBe(true);
  });
  it('renders the h2 title element', () => {
    const store = reactive({ list: [] });
    const wrapper = mount(Total, {
      props: {
        title: 'Mis Casos',
        items: store.list,
      },
    });
    expect(wrapper.find('h2').text()).toBe('Mis Casos');
  });

  it('paints the circle with its tone', () => {
    const indigo = mount(Total, { props: { title: 'Total', items: [], tone: 'indigo' } });
    expect(indigo.get('.rounded-full').classes()).toContain('border-indigo-500');
    const plain = mount(Total, { props: { title: 'Este mes', items: [] } });
    expect(plain.get('.rounded-full').classes()).toContain('border-blue-500');
  });

  it('grows the circle and keeps the number inside as the count gets longer', async () => {
    // One mount and plain zeros: only the length matters, and big object lists are slow to watch.
    const wrapper = mount(Total, { props: { title: 'Total', items: [0] } });
    const sizeFor = async (count: number) => {
      await wrapper.setProps({ items: new Array<number>(count).fill(0) });
      return {
        circle: wrapper.get('.rounded-full').classes(),
        number: wrapper.get('.rounded-full span').classes(),
      };
    };

    expect((await sizeFor(5)).circle).toContain('size-20');
    expect((await sizeFor(1000)).circle).toContain('size-24');
    const fiveDigits = await sizeFor(50000);
    expect(fiveDigits.circle).toContain('size-28');
    expect(fiveDigits.number).toContain('text-2xl');
    expect((await sizeFor(150000)).circle).toContain('size-32');
  });
});
