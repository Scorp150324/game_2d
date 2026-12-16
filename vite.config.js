export default {
  build: {
    rollupOptions: {
      input: ["index.html", "fighters.html"],
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/three/examples/jsm/")) return "three-addons";
          if (id.includes("/node_modules/three/")) return "three-core";
        },
      },
    },
  },
};
