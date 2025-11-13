import { useState, useEffect } from 'react';
import { Search, Download, ChevronLeft, ChevronRight, User, Mail, Phone, Building, Briefcase, Tag, FileText, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import ExcelJS from 'exceljs';
import api from '../../services/api';

const SubmissionsList = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, totalPages: 1 });
  const [expandedRows, setExpandedRows] = useState(new Set());

  const limit = 50;

  const fetchSubmissions = async (page = 1, search = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getSubmissions(page, limit, search);
      setSubmissions(data.submissions);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch submissions');
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions(currentPage, searchTerm);
  }, [currentPage]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchSubmissions(1, searchTerm);
  };

  // Format timestamp to match Google Sheets format (M/D/YYYY HH:MM:SS)
  const formatGoogleSheetsTimestamp = (dateString) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    
    return `${month}/${day}/${year} ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleExportCSV = async () => {
    try {
      setExporting(true);
      setError('');
      
      // Fetch all submissions for export (use a large limit to get all)
      const allSubmissionsData = await api.getSubmissions(1, 10000, searchTerm);
      const allSubmissions = allSubmissionsData.submissions;
      
      // Create a new workbook
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Submissions');
      
      // Define headers first (needed for logo positioning)
      const headers = [
        'Submitted Time',
        'Email Address',
        'Full Name',
        'Phone Number',
        'Organization/Institution',
        'Position/Title',
        'Membership Category',
        'Areas of Interest'
      ];
      
      // Load and add logo
      try {
        const logoResponse = await fetch('/logo.png');
        if (!logoResponse.ok) throw new Error('Logo not found');
        
        const logoBlob = await logoResponse.blob();
        const logoBuffer = await logoBlob.arrayBuffer();
        
        // Get image dimensions to maintain aspect ratio
        const img = new Image();
        const imgUrl = URL.createObjectURL(logoBlob);
        await new Promise((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = reject;
          img.src = imgUrl;
        });
        
        const originalWidth = img.width;
        const originalHeight = img.height;
        const aspectRatio = originalWidth / originalHeight;
        URL.revokeObjectURL(imgUrl);
        
        // Optimal logo size for Excel header
        const logoMaxWidth = 300;
        const logoMaxHeight = 70;
        let logoWidth = logoMaxWidth;
        let logoHeight = logoWidth / aspectRatio;
        
        // If height exceeds max, scale down proportionally
        if (logoHeight > logoMaxHeight) {
          logoHeight = logoMaxHeight;
          logoWidth = logoHeight * aspectRatio;
        }
        
        const logoImage = workbook.addImage({
          buffer: logoBuffer,
          extension: 'png',
        });
        
        // Create a title row with logo
        const titleRow = worksheet.addRow([]);
        titleRow.height = Math.max(70, logoHeight + 10); // Adequate height for logo
        
        // Merge cells for title area (spans all columns for centering)
        worksheet.mergeCells(1, 1, 1, headers.length);
        const titleCell = worksheet.getCell(1, 1);
        titleCell.alignment = { 
          vertical: 'middle', 
          horizontal: 'center',
          wrapText: false
        };
        
        // Center the logo: calculate start column to center it
        // Excel column width: approximately 64 pixels per column unit
        const totalColumns = headers.length;
        const logoWidthInColumns = logoWidth / 64;
        const centerCol = (totalColumns - logoWidthInColumns) / 2;
        
        // Add logo centered in the first row
        worksheet.addImage(logoImage, {
          tl: { col: Math.max(0, centerCol), row: 0 },
          ext: { width: logoWidth, height: logoHeight }
        });
        
        // Add spacing row after logo
        const spacingRow = worksheet.addRow([]);
        spacingRow.height = 8;
      } catch (logoError) {
        console.warn('Could not load logo:', logoError);
        // Continue without logo if it fails
      }
      
      // Add header row with green styling
      const headerRow = worksheet.addRow(headers);
      headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
      headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF1B4332' } // Green-900
      };
      headerRow.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
      headerRow.height = 25;
      
      // Add borders to header row
      headerRow.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin', color: { argb: 'FF0F2817' } },
          left: { style: 'thin', color: { argb: 'FF0F2817' } },
          bottom: { style: 'thin', color: { argb: 'FF0F2817' } },
          right: { style: 'thin', color: { argb: 'FF0F2817' } }
        };
      });
      
      // Add data rows
      allSubmissions.forEach(submission => {
        const row = worksheet.addRow([
          formatGoogleSheetsTimestamp(submission.submittedAt),
          submission.email,
          submission.fullName,
          submission.phone,
          submission.organization,
          submission.position,
          getMembershipCategoryLabel(submission.membershipCategory),
          submission.areasOfInterest
        ]);
        
        // Make all cells read-only (locked)
        row.eachCell((cell) => {
          cell.protection = { locked: true };
          cell.border = {
            top: { style: 'thin', color: { argb: 'FFE5E7EB' } },
            left: { style: 'thin', color: { argb: 'FFE5E7EB' } },
            bottom: { style: 'thin', color: { argb: 'FFE5E7EB' } },
            right: { style: 'thin', color: { argb: 'FFE5E7EB' } }
          };
        });
      });
      
      // Set column widths
      worksheet.columns = [
        { width: 20 }, // Submitted Time
        { width: 30 }, // Email
        { width: 25 }, // Full Name
        { width: 15 }, // Phone
        { width: 30 }, // Organization
        { width: 25 }, // Position
        { width: 30 }, // Category
        { width: 50 }, // Areas of Interest
      ];
      
      // Protect the worksheet (read-only)
      await worksheet.protect('', {
        selectLockedCells: true,
        selectUnlockedCells: true,
        formatCells: false,
        formatColumns: false,
        formatRows: false,
        insertColumns: false,
        insertRows: false,
        insertHyperlinks: false,
        deleteColumns: false,
        deleteRows: false,
        sort: false,
        autoFilter: false,
        pivotTables: false,
      });
      
      // Generate buffer and download
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = `Impilo CoP Applications (Responses)-${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
    } catch (err) {
      setError(err.message || 'Failed to export Excel file');
    } finally {
      setExporting(false);
    }
  };

  const getMembershipCategoryLabel = (category) => {
    const labels = {
      academic: 'Academic Institutions',
      government: 'Government Ministries and Parastatals',
      implementing: 'Implementing Partners',
      individual: 'Individual Contributors',
      enduser: 'End Users',
    };
    return labels[category] || category;
  };

  const toggleRow = (id) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  if (loading && submissions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-green-900 border-t-transparent"></div>
        <p className="mt-4 text-gray-600">Loading submissions...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Submissions</h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">View-only • Community of Practice applications</p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={exporting}
          className={`group relative flex items-center gap-2 px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 bg-gradient-to-r from-green-900 via-green-800 to-green-900 text-white rounded-lg sm:rounded-xl hover:from-green-800 hover:via-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base font-semibold overflow-hidden w-full sm:w-auto ${
            exporting ? 'opacity-75 cursor-not-allowed' : 'hover:scale-105'
          }`}
        >
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-700 via-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Content */}
          <div className="relative flex items-center gap-2">
            {exporting ? (
              <>
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <Download className="h-5 w-5 group-hover:animate-bounce" />
                <span>Export Excel</span>
                <div className="absolute -right-2 -top-2 h-3 w-3 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-3 sm:p-4">
        <form onSubmit={handleSearch} className="w-full">
          <div className="relative">
            <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email, organization..."
              className="w-full pl-9 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-900 focus:border-green-900 transition-all"
            />
          </div>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Modern Table Container */}
      <div className="bg-white rounded-lg sm:rounded-xl shadow-lg border border-gray-200 overflow-hidden relative">
        {/* Read-only Badge */}
        <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10">
          <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-gradient-to-r from-green-900/10 to-green-800/10 border border-green-900/20 rounded-full">
            <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-green-900 rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-green-900 hidden sm:inline">Read-Only</span>
          </div>
        </div>
        <div className="overflow-x-auto -mx-3 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-green-900 to-green-800">
                  <tr>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider w-10 sm:w-12"></th>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider min-w-[120px]">Timestamp</th>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider min-w-[150px]">Full Name</th>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider min-w-[180px]">Email</th>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider min-w-[150px] hidden md:table-cell">Organization</th>
                    <th className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 text-left text-xs font-bold text-white uppercase tracking-wider min-w-[120px]">Category</th>
                  </tr>
                </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <User className="h-12 w-12 text-gray-300 mb-4" />
                      <p className="text-gray-500 font-medium">No submissions found</p>
                      <p className="text-sm text-gray-400 mt-2">Try adjusting your search criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                submissions.map((submission, index) => {
                  const isExpanded = expandedRows.has(submission.id);
                  return (
                    <>
                      <tr 
                        key={submission.id} 
                        className={`group hover:bg-gradient-to-r hover:from-green-50/50 hover:to-transparent cursor-pointer transition-all duration-200 select-none ${
                          isExpanded ? 'bg-green-50/30' : ''
                        }`}
                        onClick={() => toggleRow(submission.id)}
                        title="Click to view details (Read-only)"
                      >
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleRow(submission.id);
                            }}
                            className={`p-1 sm:p-1.5 rounded-lg transition-all duration-200 touch-manipulation ${
                              isExpanded 
                                ? 'bg-green-900 text-white' 
                                : 'bg-gray-100 text-gray-600 group-hover:bg-green-900 group-hover:text-white'
                            }`}
                            aria-label={isExpanded ? "Collapse row" : "Expand row"}
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            )}
                          </button>
                        </td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="p-1 sm:p-1.5 bg-gray-100 rounded-lg mr-1.5 sm:mr-2 group-hover:bg-green-900/10 transition-colors flex-shrink-0">
                              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gray-500 group-hover:text-green-900" />
                            </div>
                            <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900">
                              {new Date(submission.submittedAt).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <div className="flex items-center min-w-0">
                            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-br from-green-900 to-green-800 flex items-center justify-center text-white font-semibold text-xs sm:text-sm mr-2 sm:mr-3 shadow-md flex-shrink-0">
                              {submission.fullName.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-green-900 transition-colors truncate" title={submission.fullName}>
                              {submission.fullName}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4">
                          <div className="flex items-center text-xs sm:text-sm text-gray-700 group-hover:text-gray-900 min-w-0">
                            <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 mr-1.5 sm:mr-2 flex-shrink-0 group-hover:text-green-900 transition-colors" />
                            <span className="truncate max-w-[150px] sm:max-w-[200px] md:max-w-[250px]" title={submission.email}>
                              {submission.email}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 hidden md:table-cell">
                          <div className="flex items-center text-xs sm:text-sm text-gray-700 group-hover:text-gray-900 min-w-0">
                            <Building className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 mr-1.5 sm:mr-2 flex-shrink-0 group-hover:text-green-900 transition-colors" />
                            <span className="truncate max-w-[150px] sm:max-w-[200px] md:max-w-[250px]" title={submission.organization}>
                              {submission.organization}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap">
                          <span className="px-2 sm:px-3 py-1 sm:py-1.5 inline-flex text-xs font-bold rounded-full bg-gradient-to-r from-green-900/10 to-green-800/10 text-green-900 border border-green-900/20 shadow-sm">
                            <span className="hidden sm:inline">{getMembershipCategoryLabel(submission.membershipCategory)}</span>
                            <span className="sm:hidden">{submission.membershipCategory}</span>
                          </span>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${submission.id}-details`} className="bg-gradient-to-br from-green-50/50 to-white">
                          <td colSpan="6" className="px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6">
                            <div className="relative">
                              <div className="absolute top-0 right-0 z-10">
                                <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 bg-white/80 backdrop-blur-sm border border-green-900/20 rounded-full">
                                  <div className="h-1.5 w-1.5 bg-green-900 rounded-full"></div>
                                  <span className="text-xs font-medium text-green-900 hidden sm:inline">View Only</span>
                                </div>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pl-3 sm:pl-4 border-l-2 sm:border-l-4 border-green-900 pr-12 sm:pr-16">
                                <div className="space-y-3 sm:space-y-4">
                                  {/* Organization - shown on mobile when expanded */}
                                  <div className="flex items-start group/item md:hidden">
                                    <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-900/10 to-green-800/10 rounded-lg mr-2 sm:mr-3 border border-green-900/20 flex-shrink-0">
                                      <Building className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Organization</p>
                                      <p className="text-sm font-medium text-gray-900 break-words">{submission.organization}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start group/item">
                                    <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-900/10 to-green-800/10 rounded-lg mr-2 sm:mr-3 border border-green-900/20 flex-shrink-0">
                                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</p>
                                      <p className="text-sm font-medium text-gray-900 break-words">{submission.phone}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start group/item">
                                    <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-900/10 to-green-800/10 rounded-lg mr-2 sm:mr-3 border border-green-900/20 flex-shrink-0">
                                      <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Position/Title</p>
                                      <p className="text-sm font-medium text-gray-900 break-words">{submission.position}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="space-y-3 sm:space-y-4">
                                  <div className="flex items-start group/item">
                                    <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-900/10 to-green-800/10 rounded-lg mr-2 sm:mr-3 border border-green-900/20 flex-shrink-0">
                                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-green-900" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Areas of Interest</p>
                                      <p className="text-sm text-gray-900 whitespace-pre-wrap leading-relaxed break-words">{submission.areasOfInterest}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })
              )}
            </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modern Pagination */}
        {pagination.totalPages > 1 && (
          <div className="bg-gradient-to-r from-gray-50 to-white px-3 sm:px-4 md:px-6 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 border-t border-gray-200">
                <div className="text-xs sm:text-sm text-gray-700 text-center sm:text-left">
                  Showing <span className="font-bold text-green-900">{(currentPage - 1) * limit + 1}</span> to{' '}
                  <span className="font-bold text-green-900">
                    {Math.min(currentPage * limit, pagination.total)}
                  </span>{' '}
                  of <span className="font-bold text-green-900">{pagination.total}</span> results
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm font-semibold text-gray-700 bg-white hover:bg-gradient-to-r hover:from-green-900 hover:to-green-800 hover:text-white hover:border-green-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-700 flex items-center justify-center gap-1 transition-all duration-200 shadow-sm hover:shadow-md touch-manipulation"
                  >
                    <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Previous</span>
                    <span className="sm:hidden">Prev</span>
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                    disabled={currentPage === pagination.totalPages}
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm font-semibold text-gray-700 bg-white hover:bg-gradient-to-r hover:from-green-900 hover:to-green-800 hover:text-white hover:border-green-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-700 flex items-center justify-center gap-1 transition-all duration-200 shadow-sm hover:shadow-md touch-manipulation"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <span className="sm:hidden">Next</span>
                    <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionsList;

