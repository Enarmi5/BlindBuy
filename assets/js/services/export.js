// Service d'export CSV et PDF

// Exporter en CSV
function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        showNotification(t('crud.noData'), 'error');
        return;
    }
    
    // Obtenir les clés (colonnes)
    const keys = Object.keys(data[0]);
    
    // Créer l'en-tête CSV
    let csv = keys.join(',') + '\n';
    
    // Ajouter les données
    data.forEach(item => {
        const values = keys.map(key => {
            const value = item[key];
            // Gérer les valeurs avec virgules ou guillemets
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                return `"${value.replace(/"/g, '""')}"`;
            }
            return value || '';
        });
        csv += values.join(',') + '\n';
    });
    
    // Créer le blob et télécharger
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(t('crud.exportCSV') + ' ' + t('crud.saveSuccess'), 'success');
}

// Exporter en PDF (utilise jsPDF)
function exportToPDF(elementId, filename) {
    console.log('exportToPDF appelé avec:', elementId, filename);
    try {
        // Vérifier si jsPDF est disponible
        if (typeof window.jspdf !== 'undefined' && window.jspdf.jsPDF) {
            console.log('jsPDF trouvé dans window.jspdf');
            generatePDF(elementId, filename);
        } else if (typeof window.jsPDF !== 'undefined') {
            console.log('jsPDF trouvé dans window.jsPDF');
            generatePDF(elementId, filename);
        } else {
            console.log('jsPDF non trouvé, chargement...');
            // Charger jsPDF dynamiquement
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            script.onload = () => {
                console.log('jsPDF chargé avec succès');
                generatePDF(elementId, filename);
            };
            script.onerror = () => {
                console.error('Erreur lors du chargement de jsPDF');
                if (typeof showNotification !== 'undefined') {
                    showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' lors du chargement de jsPDF', 'error');
                }
            };
            document.head.appendChild(script);
        }
    } catch (error) {
        console.error('Erreur export PDF:', error);
        if (typeof showNotification !== 'undefined') {
            showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' lors de l\'export PDF', 'error');
        }
    }
}

function generatePDF(elementId, filename) {
    console.log('generatePDF appelé avec:', elementId, filename);
    try {
        // Vérifier différentes façons dont jsPDF peut être chargé
        let jsPDF;
        if (typeof window.jspdf !== 'undefined' && window.jspdf.jsPDF) {
            jsPDF = window.jspdf.jsPDF;
            console.log('jsPDF récupéré depuis window.jspdf.jsPDF');
        } else if (typeof window.jsPDF !== 'undefined') {
            jsPDF = window.jsPDF;
            console.log('jsPDF récupéré depuis window.jsPDF');
        } else {
            console.error('jsPDF non disponible');
            // Attendre un peu si jsPDF est en cours de chargement
            setTimeout(() => {
                if (typeof window.jspdf !== 'undefined' && window.jspdf.jsPDF) {
                    generatePDF(elementId, filename);
                } else {
                    if (typeof showNotification !== 'undefined') {
                        showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' : jsPDF n\'est pas disponible', 'error');
                    }
                }
            }, 500);
            return;
        }
        
        const doc = new jsPDF();
        const element = document.getElementById(elementId);
        
        if (!element) {
            console.error('Élément non trouvé:', elementId);
            if (typeof showNotification !== 'undefined') {
                showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' : Élément non trouvé', 'error');
            }
            return;
        }
        
        console.log('Élément trouvé:', element);
        
        // Récupérer le contenu réel (peut être dans un sous-élément)
        let contentElement = element;
        const possibleContentIds = ['reviewContent', 'productContent', 'orderContent', 'customerContent', 'categoryContent'];
        for (const id of possibleContentIds) {
            const subElement = element.querySelector('#' + id);
            if (subElement && subElement.innerHTML.trim() !== '') {
                contentElement = subElement;
                console.log('Contenu trouvé dans:', id);
                break;
            }
        }
        
        console.log('Contenu à exporter:', contentElement.innerHTML.substring(0, 100));
        
        // Créer une version temporaire pour le PDF
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = contentElement.innerHTML;
        tempDiv.style.position = 'absolute';
        tempDiv.style.left = '-9999px';
        tempDiv.style.width = '800px';
        document.body.appendChild(tempDiv);
        
        // Ajouter le contenu au PDF
        const text = tempDiv.innerText || tempDiv.textContent || '';
        console.log('Texte extrait:', text.substring(0, 100));
        
        if (!text || text.trim() === '') {
            document.body.removeChild(tempDiv);
            console.error('Aucun contenu texte à exporter');
            if (typeof showNotification !== 'undefined') {
                showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' : Aucun contenu à exporter', 'error');
            }
            return;
        }
        
        const lines = doc.splitTextToSize(text, 180);
        console.log('Lignes générées:', lines.length);
        
        doc.setFontSize(16);
        doc.text(filename, 14, 20);
        
        doc.setFontSize(10);
        let y = 30;
        lines.forEach(line => {
            if (y > 280) {
                doc.addPage();
                y = 20;
            }
            doc.text(line, 14, y);
            y += 7;
        });
        
        // Nettoyer
        document.body.removeChild(tempDiv);
        
        // Télécharger
        const fileName = `${filename}_${new Date().toISOString().split('T')[0]}.pdf`;
        console.log('Téléchargement du fichier:', fileName);
        doc.save(fileName);
        
        if (typeof showNotification !== 'undefined') {
            showNotification((typeof t !== 'undefined' ? t('crud.exportPDF') : 'Export PDF') + ' ' + (typeof t !== 'undefined' ? t('crud.saveSuccess') : 'réussi'), 'success');
        }
    } catch (error) {
        console.error('Erreur génération PDF:', error);
        console.error('Stack trace:', error.stack);
        if (typeof showNotification !== 'undefined') {
        showNotification((typeof t !== 'undefined' ? t('crud.error') : 'Erreur') + ' lors de la génération du PDF: ' + (error.message || error), 'error');
    }
}

// Exposer la fonction globalement pour éviter les conflits de noms
window.exportToPDFService = exportToPDF;
}

