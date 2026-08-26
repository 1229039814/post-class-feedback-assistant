Component({
  properties: {
    content: { type: String, value: '' },
    loading: { type: Boolean, value: false },
    error: { type: String, value: '' }
  },
  methods: {
    onRephrase() { this.triggerEvent('rephrase'); },
    onCopy() { this.triggerEvent('copy'); }
  }
});
