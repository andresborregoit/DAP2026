module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};

// que es esto?
//  Es un archivo de configuración para Babel,
//  que es una herramienta que se utiliza para transpilar código JavaScript moderno
//  a una versión compatible con más entornos.
//  En este caso, se está utilizando el preset
//  "babel-preset-expo", que es un conjunto de configuraciones predefinidas para
//  proyectos de Expo. Esto permite que el código JavaScript que escribas
//  en tu proyecto sea compatible con una amplia gama de dispositivos y navegadores.