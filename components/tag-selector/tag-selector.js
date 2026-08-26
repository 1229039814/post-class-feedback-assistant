Component({
  properties: {
    items: { type: Array, value: [] },
    selected: { type: String, value: '' },
    dimension: { type: String, value: '' }
  },
  methods: {
    onTap(e) {
      const value = e.currentTarget.dataset.value;
      this.triggerEvent('select', { dimension: this.data.dimension, value });
    }
  }
});
