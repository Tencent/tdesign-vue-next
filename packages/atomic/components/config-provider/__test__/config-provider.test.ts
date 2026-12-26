import { defaultGlobalConfig } from '@tdesign/atomic-shared';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import { globalConfigStore, useConfig } from '../../../shared';
import { Empty } from '../../empty';
import { ConfigProvider } from '../index';

const PaginationConfigConsumer = defineComponent({
  name: 'PaginationConfigConsumer',
  setup() {
    const { config, globalConfig } = useConfig('pagination');
    return () =>
      h('div', [
        h('span', { 'data-testid': 'page-size' }, String(config.value.pageSize)),
        h('span', { 'data-testid': 'table-empty' }, String(globalConfig.value.table?.empty)),
      ]);
  },
});

describe('config-provider', () => {
  afterEach(() => {
    globalConfigStore.value = defaultGlobalConfig;
  });

  it('renders as fragment without extra DOM node', () => {
    const Host = defineComponent({
      name: 'ConfigProviderHost',
      setup() {
        return () =>
          h(ConfigProvider, null, {
            default: () => h('span', { 'data-testid': 'child' }, 'child'),
          });
      },
    });
    const wrapper = mount(Host);
    expect(wrapper.find('[data-testid="child"]').text()).toBe('child');
    expect(wrapper.findAll('*')).toHaveLength(1);
  });

  it('provides globalConfig to nested components via useConfig', () => {
    const wrapper = mount(ConfigProvider, {
      props: { globalConfig: { pagination: { pageSize: 25 } } },
      slots: { default: () => h(PaginationConfigConsumer) },
    });
    expect(wrapper.find('[data-testid="page-size"]').text()).toBe('25');
    expect(wrapper.find('[data-testid="table-empty"]').text()).toBe('暂无数据');
  });

  it('merges nested provider config with nearest ancestor', () => {
    const wrapper = mount(ConfigProvider, {
      props: { globalConfig: { pagination: { pageSize: 25, showJumper: false } } },
      slots: {
        default: () =>
          h(
            ConfigProvider,
            { globalConfig: { pagination: { pageSize: 50 } } },
            { default: () => h(PaginationConfigConsumer) },
          ),
      },
    });
    expect(wrapper.find('[data-testid="page-size"]').text()).toBe('50');
  });

  it('falls back to defaultGlobalConfig without provider', () => {
    const wrapper = mount(PaginationConfigConsumer);
    expect(wrapper.find('[data-testid="page-size"]').text()).toBe('10');
  });

  it('syncs root provider config into globalConfigStore', async () => {
    const wrapper = mount(ConfigProvider, {
      props: { globalConfig: { message: { duration: 5000, placement: 'bottom' } } },
      slots: { default: () => h('span', 'child') },
    });
    expect(globalConfigStore.value.message?.duration).toBe(5000);
    expect(globalConfigStore.value.message?.placement).toBe('bottom');

    await wrapper.setProps({ globalConfig: { message: { duration: 8000, placement: 'bottom' } } });
    expect(globalConfigStore.value.message?.duration).toBe(8000);
  });

  it('does not overwrite globalConfigStore from a nested provider', () => {
    mount(ConfigProvider, {
      props: { globalConfig: { message: { duration: 4000 } } },
      slots: {
        default: () =>
          h(ConfigProvider, { globalConfig: { message: { duration: 9999 } } }, { default: () => h('span', 'inner') }),
      },
    });
    expect(globalConfigStore.value.message?.duration).toBe(4000);
  });

  it('applies empty titleText config to Empty', () => {
    const wrapper = mount(ConfigProvider, {
      props: { globalConfig: { empty: { titleText: { empty: '这里空空如也' } } } },
      slots: { default: () => h(Empty) },
    });
    expect(wrapper.find('[data-slot="empty-title"]').text().trim()).toBe('这里空空如也');
  });
});
