 const links = document.querySelectorAll('.nav-link');
 const offcanvasElement = document.querySelector('#offcanvasNavbar');
  let offcanvas = null;

  if (offcanvasElement) {
    offcanvas = new bootstrap.Offcanvas(offcanvasElement);
  }


  links.forEach(link => {
    link.addEventListener('click', function () {

      links.forEach(l => l.classList.remove('active'));  // حذف active از همه
      this.classList.add('active'); 
       if (offcanvas) {
        offcanvas.hide();
      }                     // اضافه شدن به آیتم کلیک شده

    });
  });