const catalog = document.querySelector('main')
const template = document.querySelector('#scene')

for (const [index, scene] of __SCENES__.entries()) {
  const card = template.content.firstElementChild.cloneNode(true)
  const path = './scenes/' + scene.id + '/'
  const preview = card.querySelector('.preview')
  if (scene.preview) {
    preview.src = path + 'media/' + scene.preview
    if (index < 2) preview.loading = 'eager'
  } else preview.remove()

  const label = card.querySelector('.type')
  label.textContent = scene.category || 'Interactive'
  card.querySelector('h2').textContent = scene.title
  const description = card.querySelector('p')
  if (scene.description) description.textContent = scene.description
  else description.remove()

  const launch = card.querySelector('.launch')
  launch.href = path
  launch.setAttribute('aria-label', 'Explore ' + scene.title)
  catalog.append(card)
}
