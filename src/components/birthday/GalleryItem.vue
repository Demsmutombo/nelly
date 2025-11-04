<template>
  <div class="gallery-item" @click="$emit('click', photo)">
    <div class="gallery-image-container">
      <img :src="photo.url" :alt="photo.titre" class="gallery-image" />
      <div class="gallery-overlay">
        <div class="gallery-content">
          <h5>{{ photo.titre }}</h5>
          <p>{{ photo.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GalleryItem',
  props: {
    photo: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.gallery-item {
  cursor: pointer;
  margin-bottom: 30px;
  overflow: hidden;
  border-radius: 12px;
}

.gallery-image-container {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 5px 25px 0 rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.gallery-image-container:hover {
  box-shadow: 0 10px 40px 0 rgba(0,0,0,0.2);
  transform: translateY(-5px);
}

.gallery-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.gallery-image-container:hover .gallery-image {
  transform: scale(1.1);
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: 20px;
}

.gallery-image-container:hover .gallery-overlay {
  opacity: 1;
}

.gallery-content {
  color: white;
}

.gallery-content h5 {
  margin: 0 0 10px 0;
  font-weight: 700;
}

.gallery-content p {
  margin: 0;
  font-size: 0.9rem;
}
</style>

