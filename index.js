
        // Mobile Menu Functionality
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');
        const closeMobileNav = document.getElementById('close-mobile-nav');

        mobileMenuToggle.addEventListener('click', function() {
            mobileNav.classList.add('active');
        });

        closeMobileNav.addEventListener('click', function() {
            mobileNav.classList.remove('active');
        });

        // Close mobile menu when clicking on a link
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('active');
            });
        });

        // Modal Functionality
        const loginModal = document.getElementById('login-modal');
        const signupModal = document.getElementById('signup-modal');
        const loginBtn = document.getElementById('login-btn');
        const signupBtn = document.getElementById('signup-btn');
        const mobileLoginBtn = document.getElementById('mobile-login-btn');
        const mobileSignupBtn = document.getElementById('mobile-signup-btn');
        const heroSignupBtn = document.getElementById('hero-signup-btn');
        const ctaSignupBtn = document.getElementById('cta-signup-btn');
        const closeLoginModal = document.getElementById('close-login-modal');
        const closeSignupModal = document.getElementById('close-signup-modal');
        const switchToSignup = document.getElementById('switch-to-signup');
        const switchToLogin = document.getElementById('switch-to-login');

        // Open login modal
        loginBtn.addEventListener('click', function() {
            loginModal.style.display = 'flex';
        });

        mobileLoginBtn.addEventListener('click', function() {
            loginModal.style.display = 'flex';
            mobileNav.classList.remove('active');
        });

        // Open signup modal
        signupBtn.addEventListener('click', function() {
            signupModal.style.display = 'flex';
        });

        mobileSignupBtn.addEventListener('click', function() {
            signupModal.style.display = 'flex';
            mobileNav.classList.remove('active');
        });

        heroSignupBtn.addEventListener('click', function() {
            signupModal.style.display = 'flex';
        });

        ctaSignupBtn.addEventListener('click', function() {
            signupModal.style.display = 'flex';
        });

        // Close modals
        closeLoginModal.addEventListener('click', function() {
            loginModal.style.display = 'none';
        });

        closeSignupModal.addEventListener('click', function() {
            signupModal.style.display = 'none';
        });

        // Switch between modals
        switchToSignup.addEventListener('click', function() {
            loginModal.style.display = 'none';
            signupModal.style.display = 'flex';
        });

        switchToLogin.addEventListener('click', function() {
            signupModal.style.display = 'none';
            loginModal.style.display = 'flex';
        });

        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === loginModal) {
                loginModal.style.display = 'none';
            }
            if (event.target === signupModal) {
                signupModal.style.display = 'none';
            }
        });

        // Form submission
        document.getElementById('login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            try {
                const email = document.getElementById('login-email').value.trim();
                const pass = document.getElementById('login-password').value.trim();
                if(!email || !pass){ alert('Enter email and password'); return; }
                // very simple demo: find user by email or create
                const users = window.Store.getUsers();
                let user = users.find(u=>u.email===email);
                if(!user){
                    user = { id: 'U' + Date.now(), name: email.split('@')[0], email, password: pass, balance: 1000, referrerId: null, earnings: [] };
                    users.push(user);
                    window.Store.saveUsers(users);
                }
                window.Store.setSession(user.id);
                loginModal.style.display = 'none';
                window.location.reload();
            } catch(err){
                console.error(err);
                alert('Login error');
            }
        });

        document.getElementById('signup-form').addEventListener('submit', function(e) {
            e.preventDefault();
            try {
                const name = document.getElementById('signup-name').value.trim();
                const email = document.getElementById('signup-email').value.trim();
                const pass = document.getElementById('signup-password').value.trim();
                const confirm = document.getElementById('signup-confirm').value.trim();
                if(!name || !email || !pass || !confirm){ alert('Fill all fields'); return; }
                if(pass!==confirm){ alert('Passwords do not match'); return; }
                const users = window.Store.getUsers();
                if(users.some(u=>u.email===email)){ alert('Email already registered'); return; }
                const newUser = { id: 'U' + Date.now(), name, email, password: pass, balance: 500, referrerId: null, earnings: [] };
                users.push(newUser);
                window.Store.saveUsers(users);
                window.Store.setSession(newUser.id);
                signupModal.style.display = 'none';
                window.location.reload();
            } catch(err){
                console.error(err);
                alert('Signup error');
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Add scroll effect to header
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                header.style.padding = '5px 0';
            } else {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
                header.style.padding = '20px 0';
            }
        });
    

        

        // Dashboard logic
        (function(){
          function updateHeaderUser(me){
            const headerUser = document.getElementById('header-user');
            const headerAuth = document.getElementById('header-auth');
            const nameEl = document.getElementById('header-user-name');
            const idEl = document.getElementById('header-user-id');
            if(me){
              if(nameEl) nameEl.textContent = me.name || 'User';
              if(idEl) idEl.textContent = `(${me.id})`;
              if(headerUser) headerUser.style.display = 'inline-flex';
              if(headerAuth) headerAuth.style.display = 'none';
            } else {
              if(headerUser) headerUser.style.display = 'none';
              if(headerAuth) headerAuth.style.display = 'inline-flex';
            }
          }

          function runDashboard(){
          const Store = window.Store;
          function getSession(){ return Store.getSession(); }

          const session = getSession();
          if(!session){ return; }
          const me = Store.getUserById(session);
          updateHeaderUser(me);
          if(!me){ Store.clearSession(); return; }

          const uname = document.getElementById('dash-username'); if(uname) uname.textContent = me.name || 'User';

          const refInput = document.getElementById('refLink');
          if(refInput) refInput.value = `${window.location.origin}/register.html?ref=${me.id}`;

          const teamCountEl = document.getElementById('team-count');
          const totalEarningsEl = document.getElementById('total-earnings');
          const walletEl = document.getElementById('wallet-balance');

          function countNodes(nodes){
            let count=0;
            nodes.forEach(n=>{ count +=1 + countNodes(n.children); });
            return count;
          }
          function renderLevelSummary(nodes, level=1, acc={}){
            if(!nodes||!nodes.length) return acc;
            acc[level] = (acc[level]||0) + nodes.length;
            nodes.forEach(n=>renderLevelSummary(n.children, level+1, acc));
            return acc;
          }

          function renderTree(nodes, container, level=1){
            if(!nodes || !nodes.length) return;
            const ul = document.createElement('ul');
            nodes.forEach(n=>{
              const li = document.createElement('li');
              li.innerHTML = `<div class=\"node-card\"><div class=\"node-avatar\">${(n.name||'U').slice(0,1).toUpperCase()}</div><div><div style=\"font-weight:600\">${n.name}</div><div class=\"node-meta\">${n.id} • Level ${level}</div></div></div>`;
              ul.appendChild(li);
              if(n.children && n.children.length) renderTree(n.children, li, level+1);
            });
            container.appendChild(ul);
          }

          function updateTeamSection(rootUserId){
            const treeWrap = document.getElementById('team-tree');
            const levelSumEl = document.getElementById('team-level-summary');
            const tree = Store.getTeamTree(rootUserId);
            const teamCount = countNodes(tree);
            if(teamCountEl) teamCountEl.textContent = teamCount;
            if(treeWrap){ treeWrap.innerHTML=''; renderTree(tree, treeWrap); }
            if(levelSumEl){
              const map = renderLevelSummary(tree);
              levelSumEl.innerHTML = Object.keys(map).sort((a,b)=>a-b).map(l=>`<span class=\"level-pill\">L${l}: ${map[l]}</span>`).join('') || '<span class=\"node-meta\">No team yet</span>';
            }
          }

          const totalEarnings = Store.earningsSum(me.id);
          if(totalEarningsEl) totalEarningsEl.textContent = `₹${totalEarnings}`;
          if(walletEl) walletEl.textContent = `₹${me.balance||0}`;

          // initial team render and controls
          updateTeamSection(me.id);
          const teamRootInput = document.getElementById('team-root-id');
          const teamViewBtn = document.getElementById('team-view-btn');
          const teamResetBtn = document.getElementById('team-reset-btn');
          if(teamViewBtn){
            teamViewBtn.addEventListener('click', ()=>{
              const val = (teamRootInput && teamRootInput.value.trim()) || me.id;
              const exists = !!Store.getUserById(val);
              if(!exists){ alert('User ID not found'); return; }
              updateTeamSection(val);
            });
          }
          if(teamResetBtn){
            teamResetBtn.addEventListener('click', ()=>{
              if(teamRootInput) teamRootInput.value='';
              updateTeamSection(me.id);
            });
          }

          // earnings history
          const histTbody = document.getElementById('earnings-history');
          if(histTbody && me.earnings){
            histTbody.innerHTML = '';
            me.earnings.forEach(e=>{
              const tr = document.createElement('tr');
              tr.innerHTML = `<td class="py-2">${new Date(e.date).toLocaleString()}</td><td>${e.level}</td><td>₹${e.amount}</td>`;
              histTbody.appendChild(tr);
            })
          }

          // withdrawals
          const reqBtn = document.getElementById('reqWithdraw');
          const wReqWrap = document.getElementById('withdraw-requests');
          function renderWithdrawals(){
            const arr = Store.loadWithdrawals().filter(r=>r.userId===me.id);
            if(wReqWrap) wReqWrap.innerHTML = arr.map(a=>`<div class="request-chip">${a.amount} — ${a.status}</div>`).join('') || '<div style="font-size:12px;color:#9ca3af">No requests</div>';
          }
          if(reqBtn){
            reqBtn.addEventListener('click', function(){
              const amt = Number(document.getElementById('withdrawAmt').value || 0);
              try{
                Store.requestWithdrawal(me.id, amt);
                renderWithdrawals();
                alert('Withdrawal request submitted');
              }catch(err){
                if(err.message === 'INSUFFICIENT_BALANCE') return alert('Insufficient balance');
                if(err.message === 'INVALID_AMOUNT') return alert('Enter valid amount');
                console.error(err);
                alert('Withdrawal error');
              }
            })
          }
          renderWithdrawals();

          const logoutBtn = document.getElementById('logoutBtn');
          if(logoutBtn) logoutBtn.addEventListener('click', ()=>{ Store.clearSession(); window.location.reload(); });
          const headerLogout = document.getElementById('header-logout');
          if(headerLogout) headerLogout.addEventListener('click', ()=>{ Store.clearSession(); window.location.reload(); });

          }
          if (window.Store) { runDashboard(); } else { document.addEventListener('store-ready', runDashboard); }
        })();
    
        // Minimal in-memory Store for demo purposes
        (function(){
            const KEY_USERS = 'app_users';
            const KEY_SESSION = 'app_session';
            const KEY_WITHDRAWALS = 'app_withdrawals';

            function load(key, fallback){
                try{ return JSON.parse(localStorage.getItem(key)) || fallback; }catch(_){ return fallback; }
            }
            function save(key, value){ localStorage.setItem(key, JSON.stringify(value)); }

            const Store = {
                getSession(){ return load(KEY_SESSION, null); },
                setSession(id){ save(KEY_SESSION, id); },
                clearSession(){ localStorage.removeItem(KEY_SESSION); },
                getUsers(){ return load(KEY_USERS, []); },
                saveUsers(arr){ save(KEY_USERS, arr); },
                getUserById(id){ return this.getUsers().find(u=>u.id===id) || null; },
                earningsSum(id){
                    const u = this.getUserById(id); if(!u||!u.earnings) return 0;
                    return u.earnings.reduce((s,e)=>s+Number(e.amount||0),0);
                },
                getTeamTree(id){
                    const users = this.getUsers();
                    function childrenOf(parentId){ return users.filter(u=>u.referrerId===parentId); }
                    function build(parentId){
                        return childrenOf(parentId).map(c=>({ id:c.id, name:c.name||'User', children: build(c.id) }));
                    }
                    return build(id);
                },
                loadWithdrawals(){ return load(KEY_WITHDRAWALS, []); },
                saveWithdrawals(arr){ save(KEY_WITHDRAWALS, arr); },
                requestWithdrawal(userId, amount){
                    const amt = Number(amount);
                    if(!amt || amt<=0) { const e=new Error('INVALID_AMOUNT'); throw e; }
                    const users = this.getUsers();
                    const idx = users.findIndex(u=>u.id===userId);
                    if(idx===-1) throw new Error('USER_NOT_FOUND');
                    const user = users[idx];
                    const balance = Number(user.balance||0);
                    if(balance < amt){ const e=new Error('INSUFFICIENT_BALANCE'); throw e; }
                    users[idx] = { ...user, balance: balance - amt };
                    this.saveUsers(users);
                    const reqs = this.loadWithdrawals();
                    reqs.push({ id: Date.now().toString(), userId, amount: amt, status: 'PENDING' });
                    this.saveWithdrawals(reqs);
                }
            };

            // Seed sample user if none logged in
            if(!Store.getSession()){
                let users = Store.getUsers();
                if(users.length===0){
                    const me = { id:'U1001', name:'Demo User', balance: 1500, referrerId: null, earnings:[
                        { date: Date.now()-86400000*3, level: 1, amount: 200 },
                        { date: Date.now()-86400000*2, level: 2, amount: 150 },
                        { date: Date.now()-86400000, level: 1, amount: 250 }
                    ] };
                    const a = { id:'U1002', name:'Alice', balance:0, referrerId: 'U1001', earnings:[] };
                    const b = { id:'U1003', name:'Bob', balance:0, referrerId: 'U1001', earnings:[] };
                    const c = { id:'U1004', name:'Carol', balance:0, referrerId: 'U1002', earnings:[] };
                    users = [me,a,b,c];
                    Store.saveUsers(users);
                }
                Store.setSession(users[0].id);
            }

            window.Store = Store;
            document.dispatchEvent(new Event('store-ready'));
        })();
    