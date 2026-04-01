(function () {
  function shuffleShots() {
    const $rail = $("#screenshotRail");
    const items = $rail.children(".shot-card").get().sort(function () {
      return Math.random() - 0.5;
    });
    $rail.append(items);
  }

  $(function () {
    $("#shuffleShots").on("click", shuffleShots);

    $("#installBtn").on("click", function () {
      $("#installMessage").text("Installing ChatWave Messenger on your selected device.");
    });

    $("#wishlistBtn").on("click", function () {
      $("#installMessage").text("ChatWave Messenger was added to your wishlist.");
    });
  });
})();
