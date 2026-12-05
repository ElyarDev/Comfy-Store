import React from 'react'
import { useLoaderData, useLocation, useNavigate } from 'react-router-dom'

function ComplexPaginationContainer() {
    const { meta } = useLoaderData();
    const { pageCount, page } = meta.pagination;

    // PAGINATION FUNCTIONALITY
    const { search, pathname } = useLocation();
    const navigate = useNavigate();

    const handlePageChange = (pageNumber) => {
        const searchParams = new URLSearchParams(search);
        searchParams.set('page', pageNumber);
        navigate(`${pathname}?${searchParams.toString()}`);
    }

    // ADD PAGE BUTTON
    const addPageButton = ({ pageNumber, activeClass }) => {
        return (
            <button key={pageNumber} onClick={() => handlePageChange(pageNumber)}
                className={`btn btn-xs md:btn-md border-none join-item ${activeClass ? 'bg-base-300 border-base-300' : ''}`}>
                {pageNumber}
            </button>
        )
    }

    // PAGE NUMBERS
    const renderPageButtons = () => {
        const pageButtons = [];
        // FIRST BUTTON
        pageButtons.push(addPageButton({ pageNumber: 1, activeClass: page === 1 }));

        // DOTS
        if (page > 2) {
            pageButtons.push(<button className='join-item btn btn-xs md:btn-md' key='dots-1'>...</button>);
        }

        // ACTIVE/CURRENT BUTTON
        if (page !== 1 && page !== pageCount) {
            pageButtons.push(addPageButton({ pageNumber: page, activeClass: true }));
        }

        // DOTS
        if (page < pageCount - 1) {
            pageButtons.push(<button className='join-item btn btn-xs md:btn-md' key='dots-2'>...</button>);
        }

        // LAST BUTTON
        pageButtons.push(addPageButton({ pageNumber: pageCount, activeClass: page === pageCount }));

        return pageButtons;
    }

    // IF THERE IS ONLY ONE PAGE
    if (pageCount < 2) return null;

    return (
        <div className='mt-16 flex justify-end'>
            <div className="join">
                <button className='btn btn-xs sm:btn-md join-item' onClick={() => {
                    // PREV PAGE FUNCTIONALITY
                    let prevPage = page - 1;
                    if (prevPage < 1) prevPage = pageCount
                    handlePageChange(prevPage);
                }}>
                    Prev
                </button>

                {renderPageButtons()}

                <button className='btn btn-xs sm:btn-md join-item' onClick={() => {
                    // PREV PAGE FUNCTIONALITY
                    let nextPage = page + 1;
                    if (nextPage > pageCount) nextPage = 1;
                    handlePageChange(nextPage);
                }}>
                    Next
                </button>
            </div>
        </div>
    )
}

export default ComplexPaginationContainer