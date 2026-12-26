<script setup lang="ts">
import { IonButton, IonContent, IonPage } from '@ionic/vue';
</script>

<template>
  <ion-page>
    <ion-content>
      <h1>Home</h1>
      <ion-button router-link="/second">Go to /second</ion-button>
    </ion-content>
  </ion-page>
</template>
