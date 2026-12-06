# Subway Money

Clona essa oferta, do jeito que tá, não altera nada e não implementa nada que mude a sua funcionalidade, além do novo link de checkout, oferta:

https://subway-money-angola.lovable.app

Troca o link de checkout por este novo:

https://www.standerpay.com/checkout/d32f1926-b086-4e84-b76d-54aeb650cdc2

O botão de checkout só deve aparecer pra ser clicavel quando passar 1 minuto e 50 segundos do vídeo, só deve aparecer esse novo botão de checkout, o outro deixa oculto.

a[href*="lovable.dev"],

iframe[src*="lovable.dev"],

div[style*="Edit with Lovable"],

.lovable-badge {

  display: none !important;

  opacity: 0 !important;

  visibility: hidden !important;

  pointer-events: none !important;

  position: absolute !important;

  z-index: -9999 !important;

}

Aplique esse código no arquivo Index.css do projeto. 

O botão de checkout deve aparecer na última vsl e no tempo sugerido por mim.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5002c90c-73af-4e99-8a80-0aa87712641e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
