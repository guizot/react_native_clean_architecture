export default {
  core: {
    screens: {
      NotFound: {
        goHome: "Volver a la pantalla de inicio",
      },
    },
    actions: {
      retry: "Reintentar",
      undo: "Deshacer",
      share: "Compartir",
      delete: "Eliminar",
      openInBrowser: "Abrir en navegador",
    },
    errors: {
      screenNotFound: "Pantalla no encontrada",
      contextNotProvided: "{{contextName}} no esta disponible.",
      generic: "Algo salio mal. Intentalo de nuevo.",
    },
  },
  github: {
    screens: {
      GithubList: {
        title: "Lista de GitHub",
        searchPlaceholder: "Buscar usuarios de GitHub...",
        emptyTitle: "No se encontraron usuarios",
        emptySubtitle: "Prueba otro nombre de usuario o desliza para actualizar.",
        loading: "Cargando...",
      },
      GithubDetail: {
        title: "Detalle de GitHub",
        loading: "Cargando...",
        addedFavorite: "Agregado a favoritos",
        removedFavorite: "Eliminado de favoritos",
      },
      GithubFavorite: {
        title: "Favoritos de GitHub",
        emptyTitle: "Aun no hay favoritos",
        emptySubtitle: "Toca el corazon en el perfil de un usuario para guardarlo aqui.",
        removedToast: "Se elimino a {{login}} de favoritos",
      },
    },
  },
  settings: {
    title: "Configuracion",
    themeMode: "Modo de Tema",
    accentColor: "Color de Acento",
    themeModes: {
      light: "Claro",
      dark: "Oscuro",
      system: "Sistema",
    },
  },
};
