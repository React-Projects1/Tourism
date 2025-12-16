import React from 'react';
import DataTable from 'react-data-table-component';
import { ChevronDown } from 'react-feather';

const Table = ({
    data = [],
    columns = [],
    isLoading = false,
    isFetching = false,
    currentPage = 0,
    expandableRowsComponent = null
}) => {
    return (
        <div className='react-dataTable'>
            <DataTable
                noHeader
                data={data}
                columns={columns}
                expandableRows={!!expandableRowsComponent}
                expandOnRowClicked={!!expandableRowsComponent}
                className='react-dataTable'
                pagination={false}
                sortIcon={<ChevronDown size={10} />}
                progressPending={isLoading }
                paginationDefaultPage={currentPage + 1}
                expandableRowsComponent={expandableRowsComponent}
            />
        </div>
    );
};

export default Table;
