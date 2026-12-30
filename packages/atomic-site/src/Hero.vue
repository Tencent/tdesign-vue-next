<template>
  <div class="hero">
    <div class="hero-copy">
      <h1>TDesign <span>Atomic</span></h1>
      <p>基于原子化 CSS 的 Vue 组件库，支持按需复制源码。</p>
      <div class="tech">
        <span
          ><svg width="17" height="16" viewBox="0 0 32 28">
            <path fill="#41b883" d="M0 0h12l4 7 4-7h12L16 28Z" />
            <path fill="#324960" d="M6 0h6l4 7 4-7h6L16 17Z" /></svg
          >Vue 3</span
        >
        <span
          ><svg width="19" height="15" viewBox="0 0 32 20">
            <path
              fill="#09b6d4"
              d="M16 0Q9.6 0 8 6.6C10 3.5 13 2.8 16 6c3.8 4.3 13 7 16-2.6-2.4 3.4-5.4 3.1-8 1C21 2 20.8 0 16 0ZM8 10q-6.4 0-8 6.6C2 13.5 5 12.8 8 16c3.8 4.3 13 7 16-2.6-2.4 3.4-5.4 3.1-8 1C13 12 12.8 10 8 10Z"
            /></svg
          >Tailwind CSS v4</span
        >
      </div>
    </div>
    <svg class="art" viewBox="0 0 320 210" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="plate" x2="0.98" y2="0.3">
          <stop stop-color="#208dff" />
          <stop offset=".58" stop-color="#0655ff" />
          <stop offset="1" stop-color="#003dce" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stop-color="#006cff" />
          <stop offset=".49" stop-color="#389cff" />
          <stop offset=".51" stop-color="#0756ed" />
          <stop offset="1" stop-color="#002fa9" />
        </linearGradient>
        <linearGradient id="glass" x2="0.7" y2="0.9">
          <stop stop-color="#fcfeff" />
          <stop offset=".6" stop-color="#c1dfff" />
          <stop offset="1" stop-color="#77b5ff" />
        </linearGradient>
        <path id="face" d="M-84 0Q-94 -6 -84 -12L-10 -49Q0 -54 10 -49L84 -12Q94 -6 84 0L10 38Q0 43 -10 38Z" />
        <path id="rim" d="M-89 -6V4Q-89 8 -84 11L-10 49Q0 54 10 49L84 11Q89 8 89 4V-6Z" />
        <g id="sheet">
          <use href="#rim" fill="#75adff" />
          <use href="#face" fill="url(#glass)" stroke="white" stroke-width="1.6" />
        </g>
      </defs>
      <g stroke="#72a8fb" stroke-width=".8" opacity=".65" stroke-dasharray="4 4">
        <path d="M5 103 209 0M30 201 316 58M42 18 321 159M4 74 249 199M228 22v130M78 66v92" />
      </g>
      <g stroke="#5699ff" stroke-width="1.5">
        <path d="M40 57h10m-5-5v10m202 91h12m-6-6v12M80 181h8m-4-4v8M264 35h8m-4-4v8" />
      </g>
      <g transform="translate(155 143)">
        <use href="#sheet" opacity=".66" />
        <use href="#sheet" y="-34" opacity=".9" />
        <g transform="translate(0 -69)">
          <use href="#rim" fill="url(#edge)" />
          <use href="#face" fill="url(#plate)" stroke="#7bd5ff" stroke-width="1.2" />
          <image
            href="/logo.svg"
            width="56"
            height="56"
            transform="matrix(1 .51 -1 .51 0 -33)"
            style="filter: brightness(0) invert(1)"
          />
        </g>
      </g>
    </svg>
  </div>
</template>
