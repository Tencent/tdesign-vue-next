<script setup lang="ts">
import {
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Collapse,
  CollapsePanel,
  ConfigProvider,
  Descriptions,
  DescriptionsItem,
  Divider,
  Empty,
  ImageViewer,
  Link,
  Skeleton,
  Space,
  Spinner,
  Tag,
  TagCheck,
  TagCheckGroup,
  Timeline,
  TimelineItem,
  Tooltip,
  TooltipProvider,
} from '@tdesign/vue';

const tagOptions = [
  { label: '标签一', value: '1' },
  { label: '标签二', value: '2' },
  { label: '标签三', value: '3' },
];

const tagMultipleOptions = [
  { label: '多选一', value: 'a' },
  { label: '多选二', value: 'b' },
  { label: '多选三', value: 'c' },
];
</script>

<template>
  <main class="flex flex-col gap-6 p-8">
    <section class="flex flex-wrap items-center gap-4">
      <Button theme="primary">填充按钮</Button>
      <Button variant="outline">描边按钮</Button>
      <Button variant="dashed">虚框按钮</Button>
      <Button variant="text">文字按钮</Button>
      <Button theme="danger" variant="outline" ghost>幽灵按钮</Button>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <Button size="small">小按钮</Button>
      <Button>中按钮</Button>
      <Button size="large">大按钮</Button>
      <Button shape="round" theme="primary">圆角按钮</Button>
      <Button block theme="primary">块级按钮</Button>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <Button disabled>禁用按钮</Button>
      <Button loading theme="primary">加载按钮</Button>
      <Button href="https://tdesign.tencent.com" tag="a">链接按钮</Button>
    </section>

    <section class="flex items-center gap-4">
      <span>Spinner：</span>
      <Spinner />
      <Spinner label="后台处理中" />
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <Tag>灰标签</Tag>
      <Tag theme="primary">标签一</Tag>
      <Tag theme="success" variant="light">标签二</Tag>
      <Tag theme="warning" variant="outline">标签三</Tag>
      <Tag theme="danger" variant="light-outline" closable>标签四</Tag>
      <Tag color="#0052d9">自定义颜色</Tag>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <TagCheck default-checked>可选标签</TagCheck>
      <TagCheck :checked="true" disabled>选中禁用</TagCheck>
      <TagCheckGroup :default-value="['1']" :options="tagOptions" />
      <TagCheckGroup :default-value="['a']" :options="tagMultipleOptions" multiple />
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <span>Avatar：</span>
      <Avatar>W</Avatar>
      <Avatar size="small" shape="round">W</Avatar>
      <Avatar size="large">W</Avatar>
      <Avatar size="64px">W</Avatar>
      <AvatarGroup :max="2">
        <Avatar>A</Avatar>
        <Avatar>B</Avatar>
        <Avatar>C</Avatar>
      </AvatarGroup>
    </section>

    <section class="flex flex-wrap items-center gap-6">
      <span>Badge：</span>
      <Badge :count="2">
        <div class="size-10 rounded border border-gray-300 bg-gray-200" />
      </Badge>
      <Badge :count="0" show-zero>
        <div class="size-10 rounded border border-gray-300 bg-gray-200" />
      </Badge>
      <Badge :count="100">
        <div class="size-10 rounded border border-gray-300 bg-gray-200" />
      </Badge>
      <Badge dot>
        <div class="size-10 rounded border border-gray-300 bg-gray-200" />
      </Badge>
    </section>

    <section class="flex flex-col gap-2">
      <span>Divider：</span>
      <Divider />
      <Divider dashed />
      <Divider align="left">TDesign</Divider>
      <div class="flex items-center">
        <span>正直</span>
        <Divider layout="vertical" />
        <span>进取</span>
      </div>
    </section>

    <section class="flex flex-wrap items-center gap-4">
      <span>Link：</span>
      <Link theme="default">跳转链接</Link>
      <Link theme="primary" underline href="https://tdesign.tencent.com/" target="_blank"> 跳转链接 </Link>
      <Link theme="danger" hover="color">跳转链接</Link>
      <Link theme="warning" disabled>禁用链接</Link>
      <Link theme="success">跳转链接</Link>
    </section>

    <section class="flex flex-col gap-3">
      <span>Alert：</span>
      <Alert theme="info" title="提示" message="这是一条普通的消息提示" close-btn />
      <Alert theme="success" message="这是一条成功的消息提示" />
      <Alert theme="warning" message="这是一条警示信息" />
      <Alert theme="error" message="高危操作/出错信息提示" />
    </section>

    <section class="flex flex-wrap items-center gap-8">
      <span>Empty：</span>
      <Empty />
      <Empty title="空状态 Empty" description="暂无数据 Description" />
      <ConfigProvider :global-config="{ empty: { titleText: { empty: '这里空空如也' } } }">
        <Empty />
      </ConfigProvider>
    </section>

    <section class="flex flex-col gap-2">
      <span>Descriptions：</span>
      <Descriptions title="Shipping address" bordered :column="3">
        <DescriptionsItem label="Name">TDesign</DescriptionsItem>
        <DescriptionsItem label="Telephone Number">139****0609</DescriptionsItem>
        <DescriptionsItem label="Area">China Tencent Headquarters</DescriptionsItem>
        <DescriptionsItem label="Address">Shenzhen Penguin Island D1 4A Mail Center</DescriptionsItem>
      </Descriptions>
    </section>

    <section class="flex flex-col gap-2">
      <span>Timeline：</span>
      <Timeline mode="same">
        <TimelineItem label="2022-01-01" dot-color="primary">事件一</TimelineItem>
        <TimelineItem label="2022-02-01" dot-color="success">事件二</TimelineItem>
        <TimelineItem label="2022-03-01" dot-color="warning">事件三</TimelineItem>
      </Timeline>
    </section>

    <section class="flex flex-col gap-3">
      <span>Skeleton：</span>
      <div class="flex flex-col gap-4">
        <Skeleton theme="avatar" />
        <Skeleton theme="paragraph" />
        <Skeleton animation="flashed" theme="text" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <span>Collapse：</span>
      <Collapse :default-value="['item-1']">
        <CollapsePanel value="item-1" header="这是一个折叠标题">
          <div class="py-3">这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。</div>
        </CollapsePanel>
        <CollapsePanel value="item-2" header="设置默认展开项" destroy-on-collapse>
          <div class="py-3">这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。</div>
        </CollapsePanel>
      </Collapse>
    </section>

    <section class="flex flex-col gap-3">
      <span>Tooltip：</span>
      <TooltipProvider>
        <div class="flex flex-wrap items-center gap-4">
          <Tooltip content="文字提示仅展示文本内容">
            <Button variant="outline"> 悬浮时触发（默认） </Button>
          </Tooltip>
          <Tooltip content="文字提示仅展示文本内容" trigger="click">
            <Button variant="outline"> 点击时触发 </Button>
          </Tooltip>
          <Tooltip content="文字提示仅展示文本内容" theme="primary" placement="bottom-right">
            <Button theme="primary"> primary 主题 </Button>
          </Tooltip>
          <Tooltip content="不带箭头的文字提示" :show-arrow="false">
            <Button variant="outline"> 不带箭头 </Button>
          </Tooltip>
        </div>
      </TooltipProvider>
    </section>

    <section class="flex flex-col gap-3">
      <span>ImageViewer：</span>
      <div
        class="flex size-40 items-center justify-center overflow-hidden rounded-md border-4 border-solid border-gray-300"
      >
        <ImageViewer :images="['https://tdesign.gtimg.com/demo/demo-image-1.png']" :z-index="10000" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <span>Space：</span>
      <Space>
        <Button>Button</Button>
        <Button>Button</Button>
        <Button>Button</Button>
      </Space>
      <Space direction="vertical" align="center">
        <Button variant="outline">Button</Button>
        <Button variant="outline">Button</Button>
      </Space>
      <Space :separator="'|'">
        <span>文本一</span>
        <span>文本二</span>
      </Space>
    </section>
  </main>
</template>
