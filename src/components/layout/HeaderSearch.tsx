import React, { useState, useRef } from "react";
import { Search, X } from "lucide-react";

const HeaderSearch: React.FC = () => {
    const [open, setOpen] = useState(false);
    const searchInput = useRef<HTMLInputElement>(null);

    const handleOpen = () => {
        setOpen(true);
        // setOpen이 비동기로 상태를 업데이트하므로,
        // focus가 즉시 적용되지 않을 수 있습니다.
        // useEffect를 사용하거나 setTimeout으로 지연을 주면 해결할 수 있습니다.
        setTimeout(() => searchInput.current?.focus(), 0);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div className={`headerSearch ${open ? "is-open-search" : ""}`}>
            <button
                type="button"
                style={{ color: "#fff" }}
                className="headerSearch__btn"
                onClick={handleOpen}
            >
                <Search />
                <span className="blind">검색</span>
            </button>
            <form className="search-input">
                <Search />
                <input type="text" placeholder="검색어를 입력하세요" ref={searchInput} />
                <button type="button" onClick={handleClose}>
                    <X strokeWidth={1} size={40} />
                    <span className="blind">검색창 닫기</span>
                </button>
            </form>
        </div>
    );
};

export default HeaderSearch;
