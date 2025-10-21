import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

function MachineView() {
    const { id } = useParams();
    const [machine, setMachine] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saveStatus, setSaveStatus] = useState(''); // Pour montrer un message de sauvegarde

    const fetchMachineData = useCallback(async () => {
        try {
            const { data } = await axios.get(`${API_URL}/machines/${id}`);
            setMachine(data);
        } catch (err) {
            setError('Machine non trouvée ou erreur de chargement.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchMachineData();
    }, [fetchMachineData]);
    
    const handleInputChange = (e, rowIndex, field) => {
        const newDataTable = [...machine.dataTable];
        newDataTable[rowIndex][field] = e.target.value;
        setMachine({ ...machine, dataTable: newDataTable });
    };

    const handleNotesChange = (e) => {
        setMachine({ ...machine, notes: e.target.value });
    };
    
    const handleAddRow = () => {
        const newDataTable = [...machine.dataTable, { date: '', task: '', operator: '', status: '' }];
        setMachine({ ...machine, dataTable: newDataTable });
    };

    const handleSave = async () => {
        setSaveStatus('Sauvegarde...');
        try {
            await axios.put(`${API_URL}/machines/${id}`, {
                notes: machine.notes,
                dataTable: machine.dataTable
            });
            setIsEditing(false);
            setSaveStatus('Sauvegardé avec succès !');
        } catch (err) {
            setError('La sauvegarde a échoué. Veuillez réessayer.');
            setSaveStatus('Erreur !');
            console.error(err);
        }
        // Fait disparaître le message après 2 secondes
        setTimeout(() => setSaveStatus(''), 2000); 
    };

    if (loading) return <p className="text-center mt-10">Chargement des données de la machine...</p>;
    if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
    if (!machine) return null;

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">{machine.machineName}</h1>
                <div className="flex items-center gap-4">
                    {saveStatus && <span className="text-sm text-gray-500">{saveStatus}</span>}
                    <button
                        onClick={() => {
                            if (isEditing) {
                                handleSave();
                            } else {
                                setIsEditing(true);
                            }
                        }}
                        className={`px-6 py-2 text-white font-semibold rounded-md transition-colors ${
                            isEditing ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                    >
                        {isEditing ? 'Sauvegarder' : 'Modifier'}
                    </button>
                </div>
            </div>

            {/* Section du Tableau de Données */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold mb-3 text-slate-700">Tableau de Suivi</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                            <tr>
                                <th scope="col" className="px-4 py-3">Date</th>
                                <th scope="col" className="px-4 py-3">Tâche Effectuée</th>
                                <th scope="col" className="px-4 py-3">Opérateur</th>
                                <th scope="col" className="px-4 py-3">Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            {machine.dataTable.map((row, index) => (
                                <tr key={index} className="bg-white border-b">
                                    {isEditing ? (
                                        <>
                                            <td className="px-4 py-2"><input type="text" value={row.date} onChange={(e) => handleInputChange(e, index, 'date')} className="w-full p-1 border rounded" /></td>
                                            <td className="px-4 py-2"><input type="text" value={row.task} onChange={(e) => handleInputChange(e, index, 'task')} className="w-full p-1 border rounded" /></td>
                                            <td className="px-4 py-2"><input type="text" value={row.operator} onChange={(e) => handleInputChange(e, index, 'operator')} className="w-full p-1 border rounded" /></td>
                                            <td className="px-4 py-2"><input type="text" value={row.status} onChange={(e) => handleInputChange(e, index, 'status')} className="w-full p-1 border rounded" /></td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-4 py-4">{row.date}</td>
                                            <td className="px-4 py-4">{row.task}</td>
                                            <td className="px-4 py-4">{row.operator}</td>
                                            <td className="px-4 py-4">{row.status}</td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {isEditing && (
                    <button onClick={handleAddRow} className="mt-4 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 text-sm">
                        + Ajouter une ligne
                    </button>
                )}
            </div>

            {/* Section des Notes */}
            <div>
                <h2 className="text-xl font-semibold mb-3 text-slate-700">Notes et Observations</h2>
                {isEditing ? (
                    <textarea
                        value={machine.notes}
                        onChange={handleNotesChange}
                        className="w-full h-40 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ajoutez des notes, observations, ou guides de dépannage..."
                    />
                ) : (
                    <p className="bg-gray-50 p-4 rounded-md whitespace-pre-wrap min-h-[100px]">{machine.notes}</p>
                )}
            </div>
        </div>
    );
}

export default MachineView;