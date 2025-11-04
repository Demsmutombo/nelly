<template>
  <div class="timeline-container">
    <div class="timeline">
      <div 
        v-for="(moment, index) in moments" 
        :key="index"
        class="timeline-item"
        :class="{ 'timeline-inverted': index % 2 !== 0 }"
      >
        <div class="timeline-badge" :class="badgeColor">
          <i :class="moment.icon || 'now-ui-icons ui-1_calendar-60'"></i>
        </div>
        <div class="timeline-panel">
          <div class="timeline-heading">
            <h4 class="timeline-title">{{ moment.annee }}</h4>
          </div>
          <div class="timeline-body">
            <p>{{ moment.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Timeline',
  props: {
    moments: {
      type: Array,
      required: true,
      default: () => []
    },
    badgeColor: {
      type: String,
      default: 'badge-primary'
    }
  }
};
</script>

<style scoped>
.timeline-container {
  padding: 50px 0;
}

.timeline {
  position: relative;
  padding: 0;
  list-style: none;
}

.timeline:before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 4px;
  margin-left: -2px;
  background-color: #f96332;
}

.timeline-item {
  position: relative;
  margin-bottom: 50px;
  min-height: 50px;
}

.timeline-item:before,
.timeline-item:after {
  content: " ";
  display: table;
}

.timeline-item:after {
  clear: both;
}

.timeline-badge {
  position: absolute;
  top: 16px;
  left: 50%;
  margin-left: -25px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  text-align: center;
  font-size: 1.4em;
  line-height: 50px;
  color: #fff;
  background-color: #f96332;
  z-index: 100;
  border: 3px solid white;
  box-shadow: 0 5px 25px 0 rgba(0,0,0,0.2);
}

.timeline-panel {
  position: relative;
  width: 45%;
  padding: 20px;
  border: 1px solid #d4d4d4;
  border-radius: 12px;
  box-shadow: 0 5px 25px 0 rgba(0,0,0,0.1);
  background-color: white;
  float: left;
  margin-left: 0;
}

.timeline-inverted .timeline-panel {
  float: right;
  margin-right: 0;
}

.timeline-panel:before {
  content: " ";
  display: inline-block;
  position: absolute;
  top: 26px;
  right: -15px;
  border-top: 15px solid transparent;
  border-left: 15px solid #d4d4d4;
  border-right: 0 solid #d4d4d4;
  border-bottom: 15px solid transparent;
}

.timeline-inverted .timeline-panel:before {
  border-left-width: 0;
  border-right-width: 15px;
  left: -15px;
  right: auto;
}

.timeline-title {
  margin-top: 0;
  color: #f96332;
  font-weight: 700;
  font-size: 1.5rem;
}

.timeline-body p {
  margin-bottom: 0;
  color: #666;
}

@media (max-width: 767px) {
  .timeline:before {
    left: 40px;
  }

  .timeline-badge {
    left: 40px;
  }

  .timeline-panel {
    width: calc(100% - 90px);
    float: right !important;
  }

  .timeline-panel:before {
    border-left-width: 0;
    border-right-width: 15px;
    left: -15px;
    right: auto;
  }
}
</style>

