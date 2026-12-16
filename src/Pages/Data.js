import React, { useEffect } from "react";
import { getData } from "../_api/index";
import { logo } from "../Assets/images";
import { useState } from "react";
import { useRef } from "react";
import { DownloadTableExcel } from "react-export-table-to-excel";
import Pagination from "rc-pagination";
import "rc-pagination/assets/index.css";
import Loader from "../components/Loader2";

export default function Data() {
  const [data, setData] = useState([]);
  const [finalData, setFinalData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState({
    start_date: "2022-08-01",
    end_date: "2022-09-30",
  });

  const [activePage, setActivePage] = useState(1);

  const tableRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    getData({
      body: date,
      setData,
      setLoading,
    });
  }, [date]); // eslint-disable-line

  useEffect(() => {
    if (data.length) {
      updatePage(1);
    }
  }, [data]); // eslint-disable-line

  function updatePage(page) {
    setActivePage(page);
    const to = 20 * page;
    const from = to - 20;
    setFinalData(data.slice(from, to));
  }

  return (
    <div className="login-wrapper">
      <div className="brand-logo">
        <img className="img-fluid" src={logo} alt="Logo" />
      </div>
      {/* <div className="container-fluid"> */}
      <div className="calender">
        <DownloadTableExcel
          filename="users table"
          sheet="users"
          currentTableRef={tableRef.current}
        >
          <button
            type="button"
            disabled={loading}
            className="login_btn btn-res"
          >
            {" "}
            Export excel{" "}
          </button>
        </DownloadTableExcel>
        <div className="data-table-main">
          <div className="form-group f-end">
            <label className="d-label">Start Date</label>
            <input
              className="login_btn"
              onChange={(e) =>
                setDate((date) => ({ ...date, start_date: e.target.value }))
              }
              min={"2022-08-01"}
              max={"2022-09-30"}
              type="date"
              disabled={loading}
              value={date.start_date}
            />
          </div>
          <div className="form-group f-end">
            <label className="d-label">End Date</label>
            <input
              className="login_btn"
              min={"2022-08-01"}
              max={"2022-09-30"}
              disabled={loading}
              onChange={(e) =>
                setDate((date) => ({ ...date, end_date: e.target.value }))
              }
              type="date"
              value={date.end_date}
            />
          </div>
        </div>
      </div>
      <div className="responsive-table">
        <table id="data">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Email</th>
              {/* <th>Phone</th> */}
              <th>StaffID</th>
              <th>Units</th>
              <th>Office Location</th>
            </tr>
          </thead>
          {!loading ? (
            <tbody>
              {finalData.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1 + activePage * 20 - 20}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  {/* <td>{item.phone}</td> */}
                  <td>{item.staffId}</td>
                  <td>{item.units}</td>
                  <td>{item.location}</td>
                </tr>
              ))}
            </tbody>
          ) : null}
        </table>
      </div>

      {loading ? (
        <div className="data-loader">
          <Loader height={100} width={10} />
        </div>
      ) : null}

      <div className="responsive-table" style={{ display: "none" }}>
        <table id="data" ref={tableRef}>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Email</th>
              {/* <th>Phone</th> */}
              <th>StaffID</th>
              <th>Units</th>
              <th>Office Location</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{index + 1 + activePage * 20 - 20}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                {/* <td>{item.phone}</td> */}
                <td>{item.staffId}</td>
                <td>{item.units}</td>
                <td>{item.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <Pagination
          pageSize={20}
          onChange={updatePage}
          current={activePage}
          total={data.length}
          // pageSizeOptions={pageSize}
          // onShowSizeChange={(size) => setPageSize(size)}
        />
      </div>
    </div>
  );
}
