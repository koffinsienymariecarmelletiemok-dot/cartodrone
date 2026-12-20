
const analyseSol = {
parcelle: "Ferme de l'INP-HB, Yamoussoukro (ferralsol, horizon 0-20 cm)",
surfaceHa: 1, 
profondeurCm: 20, 
densiteApparente: 1.25, 
ph: 6.0, 
azote: 350, 
phosphore: 553.3, 
potassium: 1624.7, 
matiereOrganique: 0.6, 
texture: "sablo-argileuse" ,
};

const besoinsCultures = [
{
id: "mais",
nom: "Maïs",
nomScientifique: "Zea mays",
rendementVise: 3, 
phMin: 5.0,
phMax: 7.0, 
azote: 72.5,
phosphore: 22.5, 
potassium: 22.5, 
matiereOrganiqueMin: 2, 
textures: ["sablo-limoneuse", "sablo-argileuse", "limoneuse", "limono-argileuse"],
aVerifier: true,
source: "Akanvou et al., 2009, Agronomie Africaine 21(3), CNRA (essais en zone forestière, centre-ouest) ; FAO i3278 pour le pH"
},
{
id: "igname",
nom: "Igname",
nomScientifique: "Dioscorea spp.",
rendementVise: 13, 
phMin: 5.5, 
phMax: 7.0, 
azote: 30, 
phosphore: 30,
potassium: 30,
matiereOrganiqueMin: 2, 
textures: ["sablo-limoneuse", "sablo-argileuse", "limoneuse"], 
aVerifier: true,
source: "Dibi et al., CNRA Bouaké (200 kg/ha de NPK 15-15-15 + 5 t/ha de fumier recommandés pour l'igname Krenglè)"
},
{
id: "manioc",
nom: "Manioc",
nomScientifique: "Manihot esculenta",
rendementVise: 40, 
phMin: 4.2, 
phMax: 7.5,
azote: 100, 
phosphore: 50, 
potassium: 100, 
matiereOrganiqueMin: 1,
textures: ["sableuse", "sablo-limoneuse", "sablo-argileuse", "limoneuse"], 
aVerifier: true,
source: "FAO, « Produire plus avec moins : manioc » (i3278), essais de longue durée : 100 kg N + 22 kg P + 83 kg K par ha"
}

];