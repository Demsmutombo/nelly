<template>
  <div class="event-details">
    <card class="event-card">
      <h3 class="event-title">{{ evenement.titre }}</h3>
      <div class="event-info">
        <div class="info-item">
          <i class="now-ui-icons ui-1_calendar-60"></i>
          <div class="info-content">
            <strong>Date</strong>
            <p>{{ evenement.date }}</p>
          </div>
        </div>
        <div class="info-item">
          <i class="now-ui-icons tech_watch-time"></i>
          <div class="info-content">
            <strong>Heure</strong>
            <p>{{ evenement.heure }}</p>
          </div>
        </div>
        <div class="info-item">
          <i class="now-ui-icons location_pin"></i>
          <div class="info-content">
            <strong>Lieu</strong>
            <p>{{ evenement.lieu }}</p>
            <small v-if="evenement.adresse">{{ evenement.adresse }}</small>
          </div>
        </div>
        <div class="info-item" v-if="evenement.dresscode">
          <i class="now-ui-icons shopping_tag-content"></i>
          <div class="info-content">
            <strong>Dress Code</strong>
            <p>{{ evenement.dresscode }}</p>
          </div>
        </div>
      </div>
      <div class="event-description" v-if="evenement.description">
        <p>{{ evenement.description }}</p>
      </div>
    </card>
  </div>
</template>

<script>
import { Card } from '@/components';

export default {
  name: 'EventDetails',
  components: {
    Card
  },
  props: {
    evenement: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.event-details {
  margin: 40px 0;
}

.event-card {
  padding: 40px;
}

.event-title {
  text-align: center;
  margin-bottom: 40px;
  color: #2c2c2c;
  font-weight: 700;
}

.event-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}

.info-item i {
  font-size: 30px;
  color: #f96332;
  margin-top: 5px;
}

.info-content {
  flex: 1;
}

.info-content strong {
  display: block;
  color: #2c2c2c;
  margin-bottom: 5px;
  font-size: 1.1rem;
}

.info-content p {
  margin: 0;
  color: #666;
  font-size: 1rem;
}

.info-content small {
  display: block;
  color: #999;
  margin-top: 5px;
}

.event-description {
  margin-top: 30px;
  padding-top: 30px;
  border-top: 1px solid #e3e3e3;
  text-align: center;
}

.event-description p {
  color: #666;
  line-height: 1.8;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .event-card {
    padding: 25px;
  }

  .event-info {
    grid-template-columns: 1fr;
  }
}
</style>

