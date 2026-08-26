const BUILTIN_TAGS = [
  '基础薄弱', '表达积极', '计算易错', '需要鼓励', '注意力易分散',
  '思维灵活', '审题不细', '书写不规范', '进步明显', '作业拖延',
  '课堂活跃', '方法掌握慢'
];

Page({
  data: {
    students: [],
    filtered: [],
    searchKey: '',
    classList: [],
    selectedClass: '全部',
    showForm: false,
    isEdit: false,
    editId: '',
    form: { name: '', className: '', tags: [], note: '' },
    builtinTags: BUILTIN_TAGS,
    selectedFormTags: [],
    showDeleteConfirm: false,
    deleteId: ''
  },

  onLoad() {
    this.loadStudents();
  },

  onShow() {
    this.loadStudents();
  },

  loadStudents() {
    let students = wx.getStorageSync('students') || [];
    let classSet = new Set();
    students.forEach(s => { if (s.className) classSet.add(s.className); });
    let classList = ['全部', ...Array.from(classSet)];
    this.setData({
      students,
      filtered: students,
      classList,
      selectedClass: '全部'
    });
    this.applyFilter();
  },

  saveStudents() {
    wx.setStorageSync('students', this.data.students);
  },

  applyFilter() {
    let { students, searchKey, selectedClass } = this.data;
    let filtered = students.filter(s => {
      let matchName = !searchKey || s.name.indexOf(searchKey) >= 0;
      let matchClass = selectedClass === '全部' || s.className === selectedClass;
      return matchName && matchClass;
    });
    this.setData({ filtered });
  },

  onSearch(e) {
    this.setData({ searchKey: e.detail.value });
    this.applyFilter();
  },

  onSelectClass(e) {
    this.setData({ selectedClass: e.currentTarget.dataset.cls });
    this.applyFilter();
  },

  onAddStudent() {
    this.setData({
      showForm: true,
      isEdit: false,
      editId: '',
      form: { name: '', className: '', tags: [], note: '' },
      selectedFormTags: []
    });
  },

  onEditStudent(e) {
    let id = e.currentTarget.dataset.id;
    let student = this.data.students.find(s => s.id === id);
    if (!student) return;
    this.setData({
      showForm: true,
      isEdit: true,
      editId: id,
      form: {
        name: student.name,
        className: student.className || '',
        tags: student.tags || [],
        note: student.note || ''
      },
      selectedFormTags: student.tags || []
    });
  },

  onFormNameInput(e) {
    this.setData({ 'form.name': e.detail.value });
  },

  onFormClassInput(e) {
    this.setData({ 'form.className': e.detail.value });
  },

  onFormNoteInput(e) {
    this.setData({ 'form.note': e.detail.value });
  },

  onToggleTag(e) {
    let tag = e.currentTarget.dataset.tag;
    let tags = [...this.data.selectedFormTags];
    let idx = tags.indexOf(tag);
    if (idx >= 0) {
      tags.splice(idx, 1);
    } else {
      tags.push(tag);
    }
    this.setData({ selectedFormTags: tags });
  },

  onCancelForm() {
    this.setData({ showForm: false });
  },

  onSaveForm() {
    let { form, selectedFormTags, isEdit, editId } = this.data;
    if (!form.name.trim()) {
      wx.showToast({ title: '请输入学生姓名', icon: 'none' });
      return;
    }
    let students = [...this.data.students];
    if (isEdit) {
      let idx = students.findIndex(s => s.id === editId);
      if (idx >= 0) {
        students[idx] = {
          ...students[idx],
          name: form.name.trim(),
          className: form.className.trim(),
          tags: selectedFormTags,
          note: form.note.trim()
        };
      }
    } else {
      students.push({
        id: 's_' + Date.now(),
        name: form.name.trim(),
        className: form.className.trim(),
        tags: selectedFormTags,
        note: form.note.trim()
      });
    }
    this.setData({ students, showForm: false });
    this.saveStudents();
    this.loadStudents();
    wx.showToast({ title: isEdit ? '已更新' : '已添加', icon: 'success' });
  },

  onDeleteTap(e) {
    let id = e.currentTarget.dataset.id;
    this.setData({ showDeleteConfirm: true, deleteId: id });
  },

  onCancelDelete() {
    this.setData({ showDeleteConfirm: false, deleteId: '' });
  },

  onConfirmDelete() {
    let id = this.data.deleteId;
    let students = this.data.students.filter(s => s.id !== id);
    this.setData({ students, showDeleteConfirm: false, deleteId: '' });
    this.saveStudents();
    this.loadStudents();
    wx.showToast({ title: '已删除', icon: 'success' });
  },

  onStopPropagation() {}
});