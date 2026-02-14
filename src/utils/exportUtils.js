
export const exportToCSV = (data, filename = 'export.csv') => {
    if (!data || !data.length) {
        alert('No hay datos para exportar.');
        return;
    }

    // Get headers from the first object
    const headers = Object.keys(data[0]);

    // Create CSV content
    const csvContent = [
        headers.join(','), // Header row
        ...data.map(row => headers.map(header => {
            // Handle values that might contain commas or newlines
            const value = row[header] ? row[header].toString().replace(/"/g, '""') : '';
            return `"${value}"`;
        }).join(','))
    ].join('\n');

    // Create a Blob
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

    // Create download link
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
