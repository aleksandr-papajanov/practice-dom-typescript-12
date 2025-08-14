import { correctHTML } from './correct';
import { wrongHTML } from './wrong';

addStylesheet('./src/correct.css', 'correct');

const app = document.querySelector<HTMLDivElement>('#app')!;
app.insertAdjacentHTML(
  'afterbegin',
  `<header>
    <p class="logo-text">Niklas smaskisrecept</p>
    <nav>
      <a href="#" class="correct-link">Correct Version</a>
      <a href="#" class="wrong-link">
        Wrong Version
      </a>
    </nav>
  </header>`
);
app.append(correctHTML);

const correctLink = document.querySelector<HTMLSpanElement>('.correct-link')!;
const wrongLink = document.querySelector<HTMLSpanElement>('.wrong-link')!;

correctLink.addEventListener('click', () => {
  removeStylesheet('wrong');
  addStylesheet('./src/correct.css', 'correct');
  app.replaceChild(correctHTML, wrongHTML);
});

wrongLink.addEventListener('click', () => {
  removeStylesheet('correct');
  addStylesheet('./src/wrong.css', 'wrong');
  app.replaceChild(wrongHTML, correctHTML);

  fix();
});

// ######### Hoisted functions below ##########

function addStylesheet(href: string, id: string) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  if (id) link.id = id;
  document.head.appendChild(link);
}

function removeStylesheet(id: string) {
  const existing = document.getElementById(id);
  if (existing && existing.tagName === 'LINK') {
    document.head.removeChild(existing);
  }
}


function fix()
{
  const header = app.querySelector('header') as HTMLElement;
  header.style.setProperty('border-bottom-color', 'lightgray');
  header.style.setProperty('justify-content', 'normal');

  const logoText = app.querySelector('.logo-text') as HTMLElement;
  logoText.style.setProperty('color', '#384241');

  const title = app.querySelector('.introduction .description-container #recipe-name') as HTMLElement;
  title.textContent = 'Frozen Cheescake';

  const time = app.querySelector('.introduction .description-container .time-container .time') as HTMLElement;
  time.textContent = '60+ min';

  const img = app.querySelector('.introduction .image-container img') as HTMLImageElement;
  img.src = '/src/assets/frozen-cheesecake-slice.jpg';

  const ingredients = app.querySelector('.how-to-do .ingredients-container') as HTMLElement;
  ingredients.style.setProperty('background-color', 'transparent');

  const instructionsTitle = app.querySelector('.how-to-do .instructions') as HTMLElement;
  instructionsTitle.style.setProperty('box-shadow', 'none');
  instructionsTitle.style.setProperty('padding', '0');

  const ingredientsBottom = app.querySelector('.how-to-do .ingredients-list-bottom') as HTMLElement;
  ingredientsBottom.innerHTML = '';
  ingredientsBottom.appendChild(document.createElement('li')).textContent = '15st digistivetex';
  ingredientsBottom.appendChild(document.createElement('li')).textContent = 'Lite smör';

  const ingredientsPaste = app.querySelector('.how-to-do .ingredients-list-paste') as HTMLElement;
  ingredientsPaste.innerHTML = '';
  ingredientsPaste.appendChild(document.createElement('li')).textContent = '3st ägg';
  ingredientsPaste.appendChild(document.createElement('li')).textContent = '1,5dl strösocker';
  ingredientsPaste.appendChild(document.createElement('li')).textContent = '3tsk vaniljsocker';
  ingredientsPaste.appendChild(document.createElement('li')).textContent = '3dl vispgrädde';
  ingredientsPaste.appendChild(document.createElement('li')).textContent = '400g naturell philadelphiaost';

  const instructionsList = app.querySelector('.how-to-do .instructions-container .instructions-list') as HTMLElement;
  instructionsList.children[1].textContent = 'Separera ägggulor och äggvitor. Äggvitorna lägger du  en stor bunke, äggulorna i en liten bunke.';
  instructionsList.children[8].textContent = 'Ställ in i frysen över natten.';
}