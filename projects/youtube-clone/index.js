const API_KEY = ''

async function searchYTVideos() {
  try {
    const searchQuery = document.getElementById('search-input').value
    if(searchQuery.trim() === '') {
      alert('Please enter a search query')
      return;
    }
    const API_URL = `https://youtube.googleapis.com/youtube/v3/search?key=${API_KEY}&q=${searchQuery}&type=video&videoEmbeddable=true&maxResults=30&part=snippet`
    const response = await fetch(API_URL)
    const data = await response.json()
    const videos = []
    data.items.forEach(item => {
      videos.push({
        videoId: item.id.videoId,
        channelTitle: item.snippet.channelTitle,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.snippet.publishedAt,
      })
    })
    displayVideos(videos)
  } catch (error) {
    console.log(error);
  }
}

function displayVideos(videos) {
  const videosContainer = document.getElementById('videos-container')
  videosContainer.innerHTML = ''

  videos.forEach(video => {
    const colDiv = document.createElement('div')
    colDiv.classList.add('col-lg-5', 'text-center', 'mb-2', 'text-bg-light', 'rounded-1')

    const channelDiv = document.createElement('div')
    channelDiv.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'm-2')
    channelDiv.innerHTML = `
      <span class="text-bg-light border border-dark-subtle rounded-pill p-2">
        <img src="assets/channel.png" alt="Logo" width="24" height="24" class="d-inline-block align-text-top">
        <span>${video.channelTitle}</span>
      </span>
      <span class="text-muted">${new Date(video.publishedAt).toLocaleString()}</span>
    `

    const iframe = document.createElement('iframe')
    iframe.src = `https://www.youtube.com/embed/${video.videoId}`
    iframe.title = 'YouTube video player'
    iframe.frameborder = 0
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
    iframe.referrerpolicy = 'strict-origin-when-cross-origin'
    iframe.allowfullscreen = true

    const titleH2 = document.createElement('h2')
    titleH2.classList.add('fs-5')
    titleH2.innerHTML = video.title

    const descriptionP = document.createElement('p')
    descriptionP.classList.add('text-muted')
    descriptionP.innerHTML = video.description

    colDiv.append(channelDiv)
    colDiv.append(iframe)
    colDiv.append(titleH2)
    colDiv.append(descriptionP)
    videosContainer.append(colDiv)
  })
}