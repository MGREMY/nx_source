import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

import { loadRuntimeConfig, provideRuntimeConfig } from '@mgremy/core';

import { bootstrapApplication } from '@angular/platform-browser';

loadRuntimeConfig()
  .then((runtimeConfig) =>
    bootstrapApplication(AppComponent, {
      ...appConfig,
      providers: [...appConfig.providers, provideRuntimeConfig(runtimeConfig)],
    })
  )
  .catch((err: unknown) => {
    console.error(err);

    // Without configuration (or if the bootstrap failed) nothing can be rendered: show a minimal message
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    message.className = 'p-4 text-black dark:text-white';
    message.textContent = 'The application could not be started. Please try again later.';
    document.body.replaceChildren(message);
  });
