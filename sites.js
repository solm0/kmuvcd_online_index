const siteMap = document.querySelector('#site-map');

async function renderSiteMap() {
  try {
    const response = await fetch('sites.json');
    if (!response.ok) throw new Error('사이트맵을 불러오지 못했습니다.');

    const sites = await response.json();
    const categories = new Map();

    for (const site of sites) {
      if (!categories.has(site.category)) categories.set(site.category, []);
      categories.get(site.category).push(site);
    }

    siteMap.replaceChildren();

    for (const [category, categorySites] of categories) {
      const section = document.createElement('section');
      const heading = document.createElement('h2');
      const list = document.createElement('ul');

      heading.textContent = category;
      section.append(heading, list);

      for (const site of categorySites) {
        const item = document.createElement('li');

        if (site.url) {
          const link = document.createElement('a');
          link.href = site.url;
          link.textContent = site.name;
          link.rel = 'noopener';
          list.append(item);
          item.append(link);
        } else {
          item.textContent = `${site.name} (주소 준비 중)`;
          list.append(item);
        }
      }

      siteMap.append(section);
    }
  } catch (error) {
    siteMap.textContent = '웹사이트 목록을 불러오지 못했습니다.';
    console.error(error);
  }
}

renderSiteMap();
