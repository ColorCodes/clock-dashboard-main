import React from "react";

function LabelFilter({ onSearch }: { onSearch: (query: string) => void }) {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value.toLowerCase();
        onSearch(query);
    };
    return (
        <div className="pb-2 text-gray-600 font-roboto">
            <input
                type="text"
                id="searchBar"
                placeholder="Buscar..."
                className="border-double border-3 border-gray-400 rounded-lg h-10 w-42"
                onChange={handleInputChange}
            />
        </div>
    );
}

export default LabelFilter;
