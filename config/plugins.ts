export default ({ env }) => ({
  upload: {                       // Configuración del plugin de subida de archivos
    config: {
      provider: 'cloudinary',      // Usamos Cloudinary como proveedor
      providerOptions: {           // Opciones de Cloudinary
        cloud_name: env('CLOUDINARY_NAME'),   // Nombre de tu cuenta en Cloudinary (se toma de .env)
        api_key: env('CLOUDINARY_KEY'),       // API Key de tu cuenta
        api_secret: env('CLOUDINARY_SECRET') // API Secret de tu cuenta
      },
      actionOptions: {             // Opciones para acciones de subida/eliminación de archivos
        upload: {},                // Configuración extra para subir archivos (vacío = default)
        delete: {}                 // Configuración extra para eliminar archivos (vacío = default)
      }
    }
  }
});
