import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReports } from '../context/ReportsContext'

function MyReports() {
  const { user } = useAuth()
  const { reports, resolveClaim } = useReports()

  if (!user) {
    return (
      <main>
        <h1>My Reports</h1>
        <p>Please register or log in to view your reports.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    )
  }

  const myReports = reports.filter((report) => report.ownerId === user.id)

  return (
    <main>
      <h1>My Reports</h1>

      {myReports.length === 0 ? (
        <p>You haven’t submitted any reports yet.</p>
      ) : (
        myReports.map((report) => (
          <article key={report.id}>
            <h2>{report.name}</h2>
            <p>Type: {report.type}</p>
            <p>Category: {report.category}</p>
            <p>Status: {report.status}</p>
            <Link to={`/items/${report.id}`}>View report details</Link>

            <h3>Claim requests</h3>

            {report.claims.length === 0 ? (
              <p>No claim requests yet.</p>
            ) : (
              report.claims.map((claim) => (
                <section key={claim.id}>
                  <p>From: {claim.claimantName}</p>
                  <p>Message: {claim.message}</p>
                  <p>Status: {claim.status}</p>

                  {claim.status === 'Pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          resolveClaim(report.id, claim.id, 'Accepted')
                        }
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          resolveClaim(report.id, claim.id, 'Rejected')
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}
                </section>
              ))
            )}
          </article>
        ))
      )}
    </main>
  )
}

export default MyReports