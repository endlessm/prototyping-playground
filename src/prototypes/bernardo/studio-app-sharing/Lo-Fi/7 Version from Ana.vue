<!-- @studio-id d4wv4dtq95g3k1vp -->
<!-- @lofi -->
<!-- Back in Bernardo's app: Ana's v03 arrives in Home's Versions strip after Get updates on the Prototypes page, In the running. Nothing conflicts, so nothing is asked. He compares it with his pick and decides with Pick and Reject, as for any version. -->
<script setup lang="ts">
import { PrototypeLink } from '#studio/prototype'
import AppWindow from '../_wire/AppWindow.vue'
import VersionsStrip from '../_wire/VersionsStrip.vue'
import s from '../_wire/wire.module.css'
</script>

<template>
  <AppWindow share="shared" version="v02">
    <template #canvas>
      <div :class="s.compare">
        <div :class="s.compareSide">
          <span :class="s.row"><span>✓ v02</span></span>
          <div :class="s.compareFrame">Bernardo's v02</div>
        </div>
        <div :class="s.compareSide">
          <span :class="s.row"><span>○ v03 <span :class="s.muted">· Ana</span></span><span title="Stop comparing">✕</span></span>
          <div :class="s.compareFrame">Ana's v03</div>
        </div>
      </div>
    </template>
    <template #strip>
      <VersionsStrip
        actions
        :next="{ name: 'v04', from: 'v02' }"
        :versions="[
          { name: 'v03', by: 'Ana', isNew: true, compared: true },
          { name: 'v02', status: 'picked', by: 'Bernardo', open: true },
          { name: 'v01', status: 'rejected', by: 'Bernardo' },
        ]"
      />
    </template>
    <div :class="s.toast">
      Ana added v03 to Home
      <PrototypeLink to="Lo-Fi/8 Colleague opens the link" style="color: #fff">OK</PrototypeLink>
    </div>
  </AppWindow>
</template>
