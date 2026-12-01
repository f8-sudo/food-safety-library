const files = new Map([["book",["كتاب برنامج التثقيف الصحي",128]],["ppe",["أدوات الحماية الشخصية",1]],["practices",["الممارسات الخاطئة",6]],["chemicals",["رموز المواد الكيميائية",1]],["pests",["علامات تفشي الإصابة بالآفات",1]],["spoilage",["فساد الأغذية",1]],["hands",["نظافة اليدين",1]],["bacteria",["البكتيريا المسببة للتسمم الغذائي",2]],["sink",["التنظيف والتطهير باستخدام الحوض الثلاثي",1]]]);
const id = new URLSearchParams(location.search).get('file');
const file = files.get(id);
if (file) {
  const [title, pages] = file;
  const titleElement = document.querySelector('#title');
  const preview = document.querySelector('#preview');
  const path = 'materials/' + id + '.pdf';
  titleElement.textContent = title;
  document.title = title + ' | مكتبة التثقيف الصحي في منشآت الغذاء';
  document.querySelector('#page-count').textContent = pages === 1 ? 'صفحة واحدة' : pages === 2 ? 'صفحتان' : new Intl.NumberFormat('ar-SA').format(pages) + (pages > 10 ? ' صفحة' : ' صفحات');
  document.querySelector('#open').href = path;
  const download = document.querySelector('#download');
  download.href = path;
  download.download = title + '.pdf';
  preview.src = 'previews/' + id + '.jpg';
  preview.alt = 'معاينة الصفحة الأولى من ' + title;
  const mobile = matchMedia('(max-width: 680px)');
  function updateViewer() {
    preview.hidden = !mobile.matches;
    if (!mobile.matches) document.querySelector('#pdf').data = path;
  }
  mobile.addEventListener('change', updateViewer);
  updateViewer();
  document.querySelector('#reader-actions').hidden = false;
  document.querySelector('#viewer').hidden = false;
} else {
  document.querySelector('#error').hidden = false;
}
