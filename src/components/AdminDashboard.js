import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function AdminDashboard() {
    const [machines, setMachines] = useState([]);
    const [newMachineName, setNewMachineName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMachines = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/machines`);
                setMachines(data);
            } catch (err) {
                setError('Impossible de charger les machines.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchMachines();
    }, []);

    const handleAddMachine = async (e) => {
        e.preventDefault();
        if (!newMachineName.trim()) return;

        try {
            const { data } = await axios.post(`${API_URL}/machines`, {
                machineName: newMachineName,
            });
            setMachines([...machines, data]);
            setNewMachineName(''); // Vider le champ après l'ajout
        } catch (err) {
            setError('Impossible d\'ajouter la machine.');
            console.error(err);
        }
    };

    if (loading) return <p className="text-center">Chargement...</p>;
    if (error) return <p className="text-center text-red-500">{error}</p>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-6">Tableau de Bord Administrateur</h1>

            {/* Formulaire pour ajouter une machine */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Ajouter une Nouvelle Machine</h2>
                <form onSubmit={handleAddMachine} className="flex gap-4">
                    <input
                        type="text"
                        value={newMachineName}
                        onChange={(e) => setNewMachineName(e.target.value)}
                        placeholder="Nom de la machine (ex: Machine de Teinture #7)"
                        className="flex-grow p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Ajouter
                    </button>
                </form>
            </div>

            {/* Liste des machines existantes */}
            <div>
                <h2 className="text-2xl font-semibold mb-4">Machines Existantes</h2>
                <div className="space-y-4">
                    {machines.length > 0 ? (
                        machines.map((machine) => (
                            <div key={machine._id} className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
                                <h3 className="text-lg font-medium text-slate-700">{machine.machineName}</h3>
                                <div className="text-center">
                                    <img src={machine.qrCode} alt={`QR Code for ${machine.machineName}`} className="w-28 h-28 border p-1" />
                                    <a
                                        href={machine.qrCode}
                                        download={`qrcode-${machine._id}.png`}
                                        className="text-sm text-blue-600 hover:underline mt-1 block"
                                    >
                                        Imprimer
                                    </a>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-slate-500">Aucune machine trouvée. Ajoutez-en une pour commencer.</p>
                    )}
                </div>
            </div>
        </div>
    );
} // <-- LA PARENTHÈSE MANQUANTE ÉTAIT PROBABLEMENT ICI !

export default AdminDashboard;