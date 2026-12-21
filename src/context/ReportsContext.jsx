import { createContext, useContext, useReducer } from 'react'

const ReportsContext = createContext(null)

function reportsReducer(state, action) {
  switch (action.type) {
    case 'ADD_REPORT': {
      return [
        ...state,
        {
          ...action.report,
          id: crypto.randomUUID(),
          status: 'Open',
          claims: [],
        },
      ]
    }

    case 'ADD_CLAIM': {
      return state.map((report) =>
        report.id === action.reportId
          ? {
              ...report,
              claims: [
                ...report.claims,
                {
                  id: crypto.randomUUID(),
                  claimantId: action.claimantId,
                  claimantName: action.claimantName,
                  message: action.message,
                  status: 'Pending',
                },
              ],
            }
          : report
      )
    }

    case 'RESOLVE_CLAIM': {
      return state.map((report) => {
        if (report.id !== action.reportId) return report

        const claims = report.claims.map((claim) =>
          claim.id === action.claimId
            ? {
                ...claim,
                status: action.decision,
              }
            : claim
        )

        return {
          ...report,
          claims,
          status: action.decision === 'Accepted' ? 'Claimed' : report.status,
        }
      })
    }

    default:
      return state
  }
}

export function ReportsProvider({ children }) {
  const [reports, dispatch] = useReducer(reportsReducer, [])

  function addReport(report) {
    dispatch({ type: 'ADD_REPORT', report })
  }

  function addClaim(reportId, claimantId, claimantName, message) {
    dispatch({
      type: 'ADD_CLAIM',
      reportId,
      claimantId,
      claimantName,
      message,
    })
  }

  function resolveClaim(reportId, claimId, decision) {
    dispatch({
      type: 'RESOLVE_CLAIM',
      reportId,
      claimId,
      decision,
    })
  }

  return (
    <ReportsContext.Provider
      value={{ reports, addReport, addClaim, resolveClaim }}
    >
      {children}
    </ReportsContext.Provider>
  )
}

export function useReports() {
  const context = useContext(ReportsContext)

  if (!context) {
    throw new Error('useReports must be used inside ReportsProvider')
  }

  return context
}