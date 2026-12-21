import type { Component, FunctionalComponent, HTMLAttributes, VNode } from 'vue';
import { h } from 'vue';

export interface RenderStringOrComponentProps extends Record<string, any> {
  /**
   * Content to render - can be a string or a Vue component/VNode
   */
  content?: string | number | VNode | Component | true;
  /**
   * The element type to render for string content
   * @default 'span'
   */
  as?: string;
  /**
   * Additional class for the wrapper element
   */
  class?: HTMLAttributes['class'];
}

/**
 * Renders string or component based on content type
 * - string: renders `<{as} class={class}>{content}</{as}>`
 * - Component/VNode: renders `<Component class={class} />`
 * - true/undefined/null: returns undefined (no render)
 */
export const RenderStringOrComponent: FunctionalComponent<RenderStringOrComponentProps> = (props) => {
  const { content, as = 'span', class: className } = props;
  if (content === true || content === undefined || content === null) return undefined;
  if (typeof content === 'string' || typeof content === 'number') {
    return h(as, { class: className }, content);
  }
  return h(content, { class: className });
};

RenderStringOrComponent.displayName = 'TRenderStringOrComponent';
