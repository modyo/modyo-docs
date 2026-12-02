<script setup lang="ts">
import { inject, ref, watch } from 'vue'
import NavLink from './NavLink.vue'
import DropdownTransition from './DropdownTransition.vue'
import { LEGACY_STATE, routeKey } from '../../lib/theme-layout'
import { dropdownAriaLabel, isLastItemOfArray, type UserNavLink } from '../../lib/theme-nav'
import { arrowClass } from '../../lib/theme-sidebar'

defineProps<{ item: UserNavLink }>()
const state = inject(LEGACY_STATE)!
const open = ref(false)

function toggle() {
  open.value = !open.value
}

watch(() => routeKey(state.value.route), () => {
  open.value = false
})
</script>

<template>
  <div :class="['dropdown-wrapper', { open }]">
    <button class="dropdown-title" type="button" :aria-label="dropdownAriaLabel(item)" @click="toggle"><span class="title">{{ item.text }}</span> <span :class="['arrow', arrowClass(open)]"></span></button>

    <DropdownTransition>
      <ul v-show="open" class="nav-dropdown">
        <li v-for="(subItem, index) in item.items" :key="subItem.link || index" class="dropdown-item">
          <h4 v-if="subItem.type === 'links'">{{ subItem.text }}</h4> <ul v-if="subItem.type === 'links'" class="dropdown-subitem-wrapper">
            <li v-for="childSubItem in subItem.items" :key="childSubItem.link" class="dropdown-subitem">
              <NavLink
                :item="childSubItem"
                @focusout="isLastItemOfArray(childSubItem, subItem.items) && isLastItemOfArray(subItem, item.items) && toggle()"
              />
            </li>
          </ul>
          <NavLink v-else :item="subItem" @focusout="isLastItemOfArray(subItem, item.items) && toggle()" />
        </li>
      </ul>
    </DropdownTransition>
  </div>
</template>
