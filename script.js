const quantidadeItems = document.querySelector("#quantidade");
const somarQuantidade = document.querySelector("#somarQuantidade");
const subtrairQuantidade = document.querySelector("#subtrairQuantidade");

let quantidade = 1;

somarQuantidade.addEventListener("click", () => {
  quantidade++;
  quantidadeItems.textContent = quantidade;
});

subtrairQuantidade.addEventListener("click", () => {
  if (quantidade > 1) {
    quantidade--;
  }
  quantidadeItems.textContent = quantidade;
});
