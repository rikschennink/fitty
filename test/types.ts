import fitty, { FittyInstance } from 'fitty';

const instance: FittyInstance = fitty(document.createElement('div'));
const instances: FittyInstance[] = fitty('.fit');

fitty.observeWindow = false;
fitty.observeWindowDelay = 50;
fitty.fitAll();

instance.fit({ sync: true });
instances.forEach((fitted) => fitted.freeze());
