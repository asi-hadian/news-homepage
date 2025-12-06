 const links = document.querySelectorAll('.navbar-nav .nav-link');

  links.forEach(link => {
    link.addEventListener('click', function () {

      links.forEach(l => l.classList.remove('active'));  // حذف active از همه
      this.classList.add('active');                      // اضافه شدن به آیتم کلیک شده

    });
  });