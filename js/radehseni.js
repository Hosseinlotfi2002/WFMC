$(function () {
  const $birthDate = $("#birthDate");
  const $age = $("#age");
  const $ageCategory = $("#ageCategory");

  $birthDate.persianDatepicker({
    format: "YYYY/MM/DD",
    initialValue: false,
    autoClose: true,
    observer: true,

    calendar: {
      persian: {
        leapYearMode: "algorithmic",
      },
    },

    onSelect: function (unix) {
      calculateAge(unix);
    },
  });

  function calculateAge(unix) {
    if (!unix) {
      resetAgeFields();
      return;
    }

    const birth = new persianDate(unix);
    const today = new persianDate();

    const birthYear = birth.year();
    const birthMonth = birth.month();
    const birthDay = birth.date();

    const todayYear = today.year();
    const todayMonth = today.month();
    const todayDay = today.date();

    let age = todayYear - birthYear;

    // اگر تولد امسال هنوز نرسیده باشد، یک سال کم می‌کنیم.
    if (
      todayMonth < birthMonth ||
      (todayMonth === birthMonth && todayDay < birthDay)
    ) {
      age--;
    }

    if (age < 0 || age > 120) {
      resetAgeFields();
      return;
    }

    $age.val(age);

    // انتخاب خودکار رده سنی
    let category = "";

    if (age >= 13 && age <= 14) {
      category = "نونهالان";
    } else if (age >= 15 && age <= 16) {
      category = "نوجوانان";
    } else if (age >= 17 && age <= 18) {
      category = "جوانان";
    } else if (age >= 19 && age <= 22) {
      category = "امیدها";
    } else if (age >= 23 && age <= 40) {
      category = "بزرگسالان";
    }

    $ageCategory.prop("disabled", false);
    $ageCategory.val(category);
  }

  function resetAgeFields() {
    $age.val("");
    $ageCategory.val("").prop("disabled", true);
  }
});

/*محاسبه وزن*/
// =====================================
// WFMC - Age & Weight Categories
// =====================================
/*محاسبه وزن*/
