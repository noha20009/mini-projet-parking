const { createApp } = Vue;

createApp({
  data() {
    return {
      platNumbre: '',
      type: 'voiture',
      message: '',
      modalPrice: 0,

      Véhicule: [],

      Places: Array.from({ length: 12 }, (_, i) => ({
        number: `A${i + 1}`,
        occupied: false
      }))
    };
  },

  mounted() {
    this.loadData();
  },

  methods: {
    saveData() {
      localStorage.setItem('vehicles', JSON.stringify(this.Véhicule));
      localStorage.setItem('places', JSON.stringify(this.Places));
    },

    loadData() {
      const v = localStorage.getItem('vehicles');
      const p = localStorage.getItem('places');

      if (v) {
        this.Véhicule = JSON.parse(v);
        this.Véhicule.forEach(v => {
          v.entryTime = new Date(v.entryTime);
        });
      }

      if (p) this.Places = JSON.parse(p);
    },

    addVehicule() {
      const existingVehicle = this.Véhicule.find(
        v => v.plateNumber === this.platNumbre
      );

      if (existingVehicle) {
        this.message = 'Ce véhicule est déjà stationné.';
        return;
      }

      const freeSlot = this.Places.find(p => !p.occupied);
      if (!freeSlot) {
        this.message = 'Aucune place disponible.';
        return;
      }

      freeSlot.occupied = true;

      this.Véhicule.push({
        plateNumber: this.platNumbre,
        type: this.type,
        slotNumber: freeSlot.number,
        entryTime: new Date(),
        prix: 0
      });

      this.message = '';
      this.platNumbre = '';
      this.saveData();
    },

    exitvehicule(index) {
      const vehicle = this.Véhicule[index];
      const exitTime = new Date();
      const hours = (exitTime - vehicle.entryTime) / (1000 * 60 * 60);

      let rate = 0;
      if (vehicle.type === 'voiture') rate = 3;
      if (vehicle.type === 'moto') rate = 2;
      if (vehicle.type === 'camion') rate = 8;

      this.modalPrice = Math.max(5,Math.ceil(hours * rate));

      const slot = this.Places.find(p => p.number === vehicle.slotNumber);
      if (slot) slot.occupied = false;
      

      this.Véhicule.splice(index, 1);

      const modal = new bootstrap.Modal(
        document.getElementById('priceModal')
      );
      modal.show();

      this.saveData();
    },

    formatTime(date) {
      return new Date(date).toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }
}).mount('#app');
localStorage.removeItem('vehicule');
localStorage.removeItem('places');
