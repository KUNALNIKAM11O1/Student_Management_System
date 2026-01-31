import React, { useState } from 'react'

const FormPage = () => {

  const [data,setData] = useState([])
  const [totalStud,setTotalStud] = useState(0)
  const [activeStud,setActiveStud] = useState(0)
  const [totalFees,setTotalFees] = useState(0)
  const [filter,setFilter] = useState("All")
  const [loading,setloading] = useState(false)
  const [search,setSearch] = useState("")
  const [statusFilter,setStatusFilter] = useState("All")


  return (
    <>

   
<div className="container-fluid d-flex flex-column align-items-center pt-4 mb-5 position-relative"
     style={{ width: "70vw", height: "90vh" }}>

  {/* Back Button */}
  <div
    onClick={() => nav("/")}
    className="btn btn-warning text-white fw-semibold position-absolute top-0 end-0 m-2"
  >
    Back To Form
  </div>

  {/* STATS */}
  <div className="d-flex justify-content-around w-100 my-4">
    <div className="border rounded p-3 text-center">
      <p className="mb-1">Total Students</p>
      <p className="fs-3 fw-semibold">{totalStud}</p>
    </div>

    <div className="border rounded p-3 text-center">
      <p className="mb-1">Active Students</p>
      <p className="fs-3 fw-semibold">{activeStud}</p>
    </div>

    <div className="border rounded p-3 text-center">
      <p className="mb-1">Total Fees</p>
      <p className="fs-3 fw-semibold">₹ {totalFees}</p>
    </div>
  </div>

  {/* FILTER + SEARCH */}
  <div className="d-flex justify-content-between align-items-center w-100 my-3">

    {/* Filter */}
    <div className="border rounded p-3 text-center">
      <span className="fw-semibold">Filter By :</span>

      <div className="d-flex gap-3 mt-2">
        <div className="border rounded p-2">
          <span>Course :</span>
          <select
            onChange={(e) => setFilter(e.target.value)}
            className="form-select form-select-sm d-inline-block ms-2 w-auto"
          >
            <option value="All">All</option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="JS">JS</option>
            <option value="React">React</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="border rounded p-2">
          <span>Status :</span>
          <select
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select form-select-sm d-inline-block ms-2 w-auto"
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
    </div>

    {/* Search */}
    <div className="border rounded d-flex align-items-center px-2 py-1">
     
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or email"
        className="form-control border-0"
      />
    </div>
  </div>

  {/* TABLE */}
  
</div>

    
    </>
  )
}

export default FormPage