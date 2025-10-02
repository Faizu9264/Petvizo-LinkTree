function openSharePopup(id) {
  document.getElementById('share-popup-' + id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeSharePopup(id) {
  document.getElementById('share-popup-' + id).classList.remove('active');
  document.body.style.overflow = '';
}
function copyLink(link) {
  navigator.clipboard.writeText(link);
  alert('Link copied!');
}
function shareTo(platform, link, name) {
  let url = '';
  const encodedLink = encodeURIComponent(link);
  const encodedName = encodeURIComponent(name);
  switch(platform) {
    case 'x':
      url = `https://twitter.com/intent/tweet?url=${encodedLink}&text=${encodedName}`;
      break;
    case 'facebook':
      url = `https://www.facebook.com/sharer/sharer.php?u=${encodedLink}`;
      break;
    case 'whatsapp':
      url = `https://wa.me/?text=${encodedName}%20${encodedLink}`;
      break;
    case 'linkedin':
      url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedLink}`;
      break;
    case 'messenger':
      url = `https://www.facebook.com/dialog/send?link=${encodedLink}&app_id=291494419107518&redirect_uri=${encodedLink}`;
      break;
    case 'snapchat':
      url = `https://www.snapchat.com/scan?attachmentUrl=${encodedLink}`;
      break;
    case 'email':
      url = `mailto:?subject=${encodedName}&body=${encodedLink}`;
      break;
    default:
      return;
  }
  window.open(url, '_blank');
}
