<script setup lang="ts">
import { Divider } from '../index';
</script>

<template>
  <div>
    <p>
      这是第一种类型的内容元素或信息数据，通过分割线进行分割。分割线方便用户清晰明确的读取和预览，减少信息符合，提高用户使用效率。避免大段内容的聚集、信息负荷过多，导致信息获取或内容操作效率降低。
    </p>
    <Divider />
    <Divider align="left"> TDesign 5% </Divider>
    <Divider align="left" class="[--td-divider-left:10%]"> TDesign 10% </Divider>
    <Divider align="left" class="[--td-divider-left:100px]"> TDesign 100px </Divider>
    <p>
      这是第二种类型的内容元素或信息数据，通过分割线进行分割。分割线方便用户清晰明确的读取和预览，减少信息符合，提高用户使用效率。避免大段内容的聚集、信息负荷过多，导致信息获取或内容操作效率降低。
    </p>
    <Divider align="center" dashed> TDesign </Divider>
    <p>
      这是第三种类型的内容元素或信息数据，通过分割线进行分割。分割线方便用户清晰明确的读取和预览，减少信息符合，提高用户使用效率。避免大段内容的聚集、信息负荷过多，导致信息获取或内容操作效率降低。
    </p>
    <Divider align="right" dashed> TDesign </Divider>
    <p>
      这是第四种类型的内容元素或信息数据，通过分割线进行分割。分割线方便用户清晰明确的读取和预览，减少信息符合，提高用户使用效率。避免大段内容的聚集、信息负荷过多，导致信息获取或内容操作效率降低。
    </p>
  </div>
</template>
