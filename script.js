(() => {
  const inviteButton = document.querySelector('#invite-toggle');
  const inviteText = document.querySelector('#invite-text');
  inviteButton.addEventListener('click', () => {
    const willOpen = inviteText.hidden;
    inviteText.hidden = !willOpen;
    inviteButton.setAttribute('aria-expanded', String(willOpen));
    inviteButton.textContent = willOpen ? 'Скрыть текст приглашения!' : 'Посмотреть текст приглашения для друзей!';
  });
})();
